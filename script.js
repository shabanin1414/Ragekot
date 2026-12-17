// Небольшие эффекты появления элементов при прокрутке
const cards = document.querySelectorAll('.social-card, .about-content, .socials h2');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

cards.forEach(el => {
  el.classList.add('reveal-on-scroll');
  observer.observe(el);
});

// Параллакс для фоновой сетки — лёгкий и ненавязчивый
const grid = document.querySelector('.hero-grid');
window.addEventListener('pointermove', event => {
  if (!grid || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const x = (event.clientX / window.innerWidth - 0.5) * 8;
  const y = (event.clientY / window.innerHeight - 0.5) * 8;
  grid.style.transform = `perspective(500px) rotateX(${8 + y}deg) translate(${x}px, ${y}px)`;
});
