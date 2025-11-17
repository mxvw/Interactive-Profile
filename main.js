function calculateAge(birthYear) {
    const year = Number(birthYear);
    if (!Number.isFinite(year)) return NaN;
    const now = new Date().getFullYear();
    return now - year;
}

function normalizeName(name) {
    if (typeof name !== 'string') return '';
    const trimmed = name.trim().toLowerCase();
    if (trimmed.length === 0) return '';
    return trimmed
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function validateEmail(email) {
    if (typeof email !== 'string') return false;
    const e = email.trim().toLowerCase();
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(e);
}

const fullNameEl = document.getElementById('fullName');
const birthYearEl = document.getElementById('birthYear');
const emailEl = document.getElementById('email');
const hobbyEl = document.getElementById('hobby');
const genderEl = document.getElementById('gender');

const nameError = document.getElementById('nameError');
const birthError = document.getElementById('birthError');
const emailError = document.getElementById('emailError');
const hobbyError = document.getElementById('hobbyError');
const genderError = document.getElementById('genderError');

const resName = document.getElementById('resName');
const resEmail = document.getElementById('resEmail');
const resAge = document.getElementById('resAge');
const resCategory = document.getElementById('resCategory');
const resHobby = document.getElementById('resHobby');
const resGender = document.getElementById('resGender');

const saveBtn = document.getElementById('saveBtn');
const clearBtn = document.getElementById('clearBtn');

function clearForm() {
    fullNameEl.value = '';
    birthYearEl.value = '';
    emailEl.value = '';
    hobbyEl.value = '';
    genderEl.value = '';
    [nameError, birthError, emailError, hobbyError, genderError].forEach(el => el.textContent = '');
    renderEmpty();
    localStorage.removeItem('ip_profile');
}

function renderEmpty() {
    resName.textContent = '—';
    resEmail.textContent = '—';
    resAge.textContent = '—';
    resCategory.textContent = '—';
    resHobby.textContent = '—';
    resGender.textContent = '—';
}

function genderLabel(value) {
    switch ((value || '').toLowerCase()) {
        case 'male': return 'Male';
        case 'female': return 'Female';
        case 'other': return 'Other';
        default: return 'Not specified';
    }
}

function ageCategory(age) {
    return (age >= 0 && age <= 12) ? 'Child'
        : (age >= 13 && age <= 19) ? 'Teen'
            : (age >= 20 && age <= 59) ? 'Adult'
                : (age >= 60) ? 'Senior'
                    : 'Unknown';
}

ageCategory();

function renderProfile(data) {
    const name = normalizeName(String(data.fullName || ''));
    const emailNormalized = String(data.email || '').trim().toLowerCase();
    const birth = Number(data.birthYear);
    const age = calculateAge(birth);
    const hobbyRaw = String(data.hobby || '').trim();

    const hobbiesArr = hobbyRaw.length ? hobbyRaw.split(',').map(h => h.trim()).filter(Boolean) : [];
    const hobbiesText = hobbiesArr.length ? hobbiesArr.join(', ') : '—';
    const hobbyRepeated = hobbiesText === '—' ? '—' : (hobbiesText + ' — ' + hobbiesText);

    resName.textContent = name || '—';
    resEmail.textContent = emailNormalized || '—';
    resAge.textContent = Number.isFinite(age) ? String(age) : '—';
    resCategory.textContent = Number.isFinite(age) ? ageCategory(age) : '—';
    resHobby.textContent = hobbyRepeated;
    resGender.textContent = genderLabel(data.gender);
}

function validateForm(values) {
    let valid = true;
    [nameError, birthError, emailError, hobbyError, genderError].forEach(el => el.textContent = '');

    if (!values.fullName || String(values.fullName).trim().length < 2) {
        nameError.textContent = "To'liq ism kirit.";
        valid = false;
    }

    const by = Number(values.birthYear);
    if (!Number.isInteger(by) || by < 1900 || by > new Date().getFullYear()) {
        birthError.textContent = "1900-2025 oralig'da son kirit";
        valid = false;
    }

    if (!validateEmail(values.email)) {
        emailError.textContent = 'Notogri email';
        valid = false;
    }

    if (values.hobby && String(values.hobby).trim().length > 0) {
        const pieces = String(values.hobby).split(',').map(s => s.trim()).filter(Boolean);
        if (pieces.length === 0) {
            hobbyError.textContent = 'Hobbini vergul bilan ajrat yoki bosh qoldir';
            valid = false;
        }
    }

    if (!values.gender) {
        genderError.textContent = 'Jins tanla';
        valid = false;
    }

    return valid;
}

saveBtn.addEventListener('click', function () {
    const values = {
        fullName: fullNameEl.value,
        birthYear: birthYearEl.value,
        email: emailEl.value,
        hobby: hobbyEl.value,
        gender: genderEl.value
    };

    const isValid = validateForm(values);
    if (!isValid) return;

    const birthNum = Number(values.birthYear);
    const age = calculateAge(birthNum);

    const profile = {
        fullName: values.fullName,
        birthYear: birthNum,
        email: values.email.trim().toLowerCase(),
        hobby: values.hobby,
        gender: values.gender
    };

    try { localStorage.setItem('ip_profile', JSON.stringify(profile)); } catch (e) { console.warn('Storage failed', e); }

    renderProfile(profile);
});

clearBtn.addEventListener('click', function () {
    clearForm();
});


document.addEventListener("DOMContentLoaded", () => {
    const left = document.querySelector(".form_left");
    const right = document.querySelector(".form_right");
    const footer = document.querySelector(".footer");

    setTimeout(() => {
        left.classList.add("show_left");
        right.classList.add("show_right");
    }, 300);


    const footerObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    footer.classList.add("footer_show");
                }
            });
        },
        { threshold: 0.4 }
    );

    footerObserver.observe(footer);
});
