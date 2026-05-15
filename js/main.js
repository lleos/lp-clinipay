/* ── FAQ accordion ── */
function toggleFaq(el) {
  const item = el.closest('.faq-item');
  const wasOpen = item.classList.contains('open');

  document
    .querySelectorAll('.faq-item.open')
    .forEach(i => i.classList.remove('open'));

  if (!wasOpen) item.classList.add('open');
}

/* ── Scroll-to-form ── */
function scrollToForm(e) {
  e && e.preventDefault();

  const f = document.getElementById('formulario');

  if (f) {
    f.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

document
  .querySelectorAll('.btn-primary, #imp-cta, #cta-final-btn')
  .forEach(b => {
    b.addEventListener('click', scrollToForm);
  });

/* ── Navbar scroll state ── */
const navEl = document.getElementById('nav');

window.addEventListener(
  'scroll',
  () => {
    navEl.classList.toggle('scrolled', window.scrollY > 12);
  },
  { passive: true }
);

/* ── Scroll reveal — staggered siblings ── */
const sr = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el = entry.target;

      const siblings = Array.from(
        el.parentElement.querySelectorAll('.sr')
      );

      const idx = siblings.indexOf(el);

      setTimeout(() => {
        el.classList.add('in');
      }, idx * 65);

      sr.unobserve(el);
    });
  },
  {
    threshold: 0.07,
    rootMargin: '0px 0px -40px 0px'
  }
);

document.querySelectorAll('.sr').forEach(el => {
  sr.observe(el);
});

/* ── Init modules ── */
initVideoPlayer();
initTabs();