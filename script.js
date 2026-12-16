(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const screenshot = new URLSearchParams(location.search).has('screenshot') || new URLSearchParams(location.search).has('reducedMotion');
  document.documentElement.classList.add('js');
  document.querySelector('#year').textContent = new Date().getFullYear();

  const toggle = document.querySelector('.menu-toggle');
  const header = document.querySelector('.topbar');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Đóng điều hướng' : 'Mở điều hướng');
    header.classList.toggle('nav-open', open);
  });
  header.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => {
    header.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));

  if (!reduced && !coarse && !screenshot) {
    let frame = 0;
    window.addEventListener('pointermove', event => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const rect = document.querySelector('.hero-art').getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, (event.clientX - rect.left - rect.width / 2) / (rect.width / 2)));
        const y = Math.max(-1, Math.min(1, (event.clientY - rect.top - rect.height / 2) / (rect.height / 2)));
        document.documentElement.style.setProperty('--mx', x.toFixed(3));
        document.documentElement.style.setProperty('--my', y.toFixed(3));
        frame = 0;
      });
    }, { passive: true });
  }

  const candidates = document.querySelectorAll('.intro,.skills,.projects,.contact,.project-card');
  if (!reduced && !screenshot && 'IntersectionObserver' in window) {
    candidates.forEach(element => element.classList.add('reveal'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    candidates.forEach(element => observer.observe(element));
  }
})();
