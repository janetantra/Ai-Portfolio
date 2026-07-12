/* ========= MARVIN CANONIGO — SHARED SITE SCRIPT ========= */

/* --- Iron Gate transition (runs on every page) --- */
(function () {
  const overlay = document.getElementById('gate-overlay');
  if (!overlay) return;

  // Open the gate shortly after the new page paints
  window.addEventListener('load', () => {
    setTimeout(() => overlay.classList.add('open'), 180);
  });

  function closeGateThenGo(href) {
    overlay.classList.remove('open');
    setTimeout(() => { window.location.href = href; }, 820);
  }

  document.querySelectorAll('a.gate-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || link.target === '_blank') return;
      e.preventDefault();
      closeGateThenGo(href);
    });
  });
})();

/* --- Custom tool cursor (desktop / fine-pointer only) --- */
(function () {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  const cursor = document.getElementById('cursor-tool');
  if (!cursor) return;
  document.body.classList.add('custom-cursor-active');

  let mx = window.innerWidth / 2, my = window.innerHeight / 2, cx = mx, cy = my;
  document.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });

  function loop() {
    cx += (mx - cx) * 0.22;
    cy += (my - cy) * 0.22;
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  }
  loop();

  const hoverSelector = 'a, button, .cta-tile, .proj-gallery img, .contact-card, input, textarea, .btn-primary, .btn-outline';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverSelector)) cursor.classList.add('active');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverSelector)) cursor.classList.remove('active');
  });
})();

/* --- Scroll reveal --- */
(function () {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => obs.observe(el));
})();

/* --- Skill bar fill trigger --- */
(function () {
  const cols = document.querySelectorAll('.skills-col');
  if (!cols.length) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.skill-fill').forEach(b => { b.style.width = b.dataset.width || b.style.width; });
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.25 });
  cols.forEach(el => obs.observe(el));
})();

/* --- Active nav link highlight on scroll (single-page sections) --- */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navAs = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navAs.length) return;
  const onScroll = () => {
    let current = sections[0].id;
    sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 140) current = sec.id; });
    navAs.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* --- Smooth scroll for in-page anchors --- */
document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
    }
  });
});

/* --- Image lightbox modal (projects page) --- */
function openImageModal(src) {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  if (!modal || !modalImg) return;
  modalImg.src = src;
  modal.classList.add('open');
  modal.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}
function closeImageModal() {
  const modal = document.getElementById('imageModal');
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = 'auto';
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeImageModal(); });
