/* Menu mobile: hambúrguer <-> X */
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const menuIcon = menuToggle.querySelector('i');

function setMenu(aberto) {
    nav.classList.toggle('open', aberto);
    menuIcon.classList.toggle('fa-bars', !aberto);
    menuIcon.classList.toggle('fa-xmark', aberto);
    menuToggle.setAttribute('aria-expanded', aberto);
    menuToggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
}

menuToggle.addEventListener('click', () => {
    setMenu(!nav.classList.contains('open'));
});

nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    setMenu(false);
}));

window.addEventListener('resize', () => {
    if (window.innerWidth > 900) setMenu(false);
});

/* Animação ao rolar */
const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));