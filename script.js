// Navigasi: highlight tab aktif sesuai section yang terlihat
const tabs = document.querySelectorAll('.tab');
const sections = document.querySelectorAll('main section[id]');

const navObserver = new IntersectionObserver((entries) => {
entries.forEach(entry => {
    if (entry.isIntersecting) {
    tabs.forEach(t => t.classList.remove('active'));
    const active = document.querySelector(`.tab[href="#${entry.target.id}"]`);
    if (active) active.classList.add('active');
    }
});
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => navObserver.observe(s));

// Scroll reveal (elemen muncul perlahan saat di-scroll ke layar)
const revealObserver = new IntersectionObserver((entries) => {
entries.forEach(entry => {
    if (entry.isIntersecting) {
    entry.target.classList.add('in');
    revealObserver.unobserve(entry.target);
    }
});
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Skill bar terisi otomatis saat bagian Keahlian terlihat
const skillSection = document.getElementById('skillsList');
const skillObserver = new IntersectionObserver((entries) => {
entries.forEach(entry => {
    if (entry.isIntersecting) {
    document.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.pct + '%';
    });
    skillObserver.disconnect();
    }
});
}, { threshold: 0.3 });
if (skillSection) skillObserver.observe(skillSection);

// Form kontak (versi demo — belum terhubung ke backend/email)
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
form.addEventListener('submit', (e) => {
e.preventDefault();
note.textContent = '✓ Pesan berhasil dikirim (demo). Hubungkan formulir ini ke backend/email service pilihanmu.';
form.reset();
});