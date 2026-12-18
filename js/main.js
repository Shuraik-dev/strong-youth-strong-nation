// Shared utilities for Strong Youth, Strong Nation

function initNavbar() {
    const toggleBtn = document.getElementById('navToggleBtn');
    const navLinks = document.getElementById('navLinks');
    if (toggleBtn && navLinks) {
        toggleBtn.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
    }
}

function getStoredData(key, fallback = []) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
        return fallback;
    }
}

function saveStoredData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
        console.error('Could not save to localStorage:', e);
    }
}

function escapeHtml(str) {
    if (typeof str !== 'string') return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function formatReadableDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-IN', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Doctor Consultation Modal (uses existing contact details only)
function initDoctorConsultModal() {
    const modal = document.getElementById('consultModal');
    if (!modal) return;

    const closeBtn = document.getElementById('closeConsultModal');
    const docNameEl = document.getElementById('modalDoctorName');
    const docQualEl = document.getElementById('modalDoctorQual');
    const emailBtn = document.getElementById('modalEmailLink');

    document.querySelectorAll('.consult-btn, .more-info-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const name = btn.dataset.doctor || 'Doctor';
            const qual = btn.dataset.qual || '';
            docNameEl.textContent = name;
            docQualEl.textContent = qual;
            const subject = encodeURIComponent(`Consultation Request - ${name}`);
            emailBtn.href = `mailto:shuraiksayyad@gmail.com?subject=${subject}`;
            modal.classList.add('open');
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => modal.classList.remove('open'));
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initDoctorConsultModal();
});
