// ===== MOBILE NAV =====
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));

// ===== ACTIVE NAV =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop, height = section.offsetHeight, id = section.getAttribute('id');
        if (scrollY >= top && scrollY < top + height) {
            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href') === '#' + id) item.classList.add('active');
            });
        }
    });
});

// ===== FILTER =====
function filterCards() {
    const type = document.getElementById('filterType').value;
    const price = document.getElementById('filterPrice').value;
    const third = document.getElementById('filterCC') || document.getElementById('filterBrand');
    const thirdVal = third ? third.value : 'all';
    const thirdAttr = third ? (third.id === 'filterCC' ? 'cc' : 'brand') : null;

    const cards = document.querySelectorAll('.card');
    const noResults = document.getElementById('noResults');
    let visible = 0;

    cards.forEach(card => {
        const matchType = type === 'all' || card.dataset.type === type;
        const matchPrice = price === 'all' || card.dataset.price === price;
        const matchThird = thirdVal === 'all' || (thirdAttr && card.dataset[thirdAttr] === thirdVal);

        if (matchType && matchPrice && matchThird) {
            card.style.display = '';
            visible++;
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            setTimeout(() => { card.style.transition = 'all 0.4s ease'; card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
        } else {
            card.style.display = 'none';
        }
    });
    noResults.style.display = visible === 0 ? 'block' : 'none';
}

// ===== MODAL =====
function showDetail(name) {
    document.getElementById('modalTitle').textContent = name;
    document.getElementById('modalBody').textContent = `Terima kasih atas ketertarikan Anda pada ${name}. Untuk informasi detail, spesifikasi lengkap, dan simulasi pembiayaan, silakan hubungi tim kami melalui WhatsApp atau isi form kontak.`;
    document.getElementById('modalOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeModal() { document.getElementById('modalOverlay').classList.remove('active'); document.body.style.overflow = ''; }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ===== FORM =====
function submitForm(event) {
    event.preventDefault();
    const btn = event.target.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = '✅ Pesan Terkirim!'; btn.style.background = '#10b981'; btn.disabled = true;
    setTimeout(() => { btn.textContent = orig; btn.style.background = ''; btn.disabled = false; event.target.reset(); }, 3000);
}

// ===== SCROLL ANIM =====
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; } });
}, { threshold: 0.1 });
document.querySelectorAll('.card, .feature-card, .contact-item').forEach(el => {
    el.style.opacity = '0'; el.style.transform = 'translateY(30px)'; el.style.transition = 'all 0.6s ease'; observer.observe(el);
});

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    nav.style.background = window.scrollY > 50 ? 'rgba(15,15,26,0.95)' : 'rgba(15,15,26,0.85)';
    nav.style.boxShadow = window.scrollY > 50 ? '0 4px 20px rgba(0,0,0,0.3)' : 'none';
});
