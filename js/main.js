/* Menu mobile */
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', false);
}));

/* Animação ao rolar */
const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* Carrossel */
const track = document.getElementById('track');
const slides = Array.from(track.children);
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const carousel = document.getElementById('carousel');
const dotsWrap = document.getElementById('dots');

let currentIndex = 0;
const totalSlides = slides.length;
let autoSlideInterval;

const autoInterval = 5000;
const autoTransition = '0.8s';
const manualTransition = '0.3s';

const dots = slides.map((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'Ir para a foto ' + (i + 1));
    b.addEventListener('click', () => { currentIndex = i; updateCarousel(manualTransition); resetAutoSlide(); });
    dotsWrap.appendChild(b);
    return b;
});

function updateCarousel(speed) {
    track.style.transition = `transform ${speed} ease-in-out`;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
}

function moveToNextSlide(isManual = false) {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateCarousel(isManual ? manualTransition : autoTransition);
}

function moveToPrevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateCarousel(manualTransition);
}

nextBtn.addEventListener('click', () => { moveToNextSlide(true); resetAutoSlide(); });
prevBtn.addEventListener('click', () => { moveToPrevSlide(); resetAutoSlide(); });

function startAutoSlide() { autoSlideInterval = setInterval(() => moveToNextSlide(false), autoInterval); }
function stopAutoSlide() { clearInterval(autoSlideInterval); }
function resetAutoSlide() { stopAutoSlide(); startAutoSlide(); }

carousel.addEventListener('mouseenter', stopAutoSlide);
carousel.addEventListener('mouseleave', startAutoSlide);
carousel.addEventListener('touchstart', stopAutoSlide, { passive: true });
carousel.addEventListener('touchend', startAutoSlide);

updateCarousel(manualTransition);
startAutoSlide();
