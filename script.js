// Header turns solid when you scroll
const header = document.getElementById('header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 30), { passive: true });

// Mobile menu
const burger = document.getElementById('burger');
function setMenu(open) {
  header.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
document.querySelectorAll('.links a, .book, .logo').forEach(a => a.addEventListener('click', () => setMenu(false)));

// 3D tilt: follows the mouse or finger
const hero = document.getElementById('home');
const stack = document.getElementById('stack');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  hero.addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    stack.style.setProperty('--ry', (-8 + x * 36) + 'deg');
    stack.style.setProperty('--rx', (y * -18) + 'deg');
  });
  hero.addEventListener('pointerleave', () => {
    stack.style.removeProperty('--ry');
    stack.style.removeProperty('--rx');
  });
}

// Play only one video at a time
const videos = document.querySelectorAll('video');
videos.forEach(v => v.addEventListener('play', () => videos.forEach(o => o !== v && o.pause())));
