// nav scroll state
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  }));

  // reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // menu filter tabs
  const tabs = document.querySelectorAll('.tab');
  const cards = document.querySelectorAll('.card');
  function applyFilter(filter){
    tabs.forEach(t => t.classList.toggle('active', t.dataset.filter === filter));
    cards.forEach(c => {
      const match = filter === 'all' || c.dataset.category === filter;
      c.classList.toggle('hidden', !match);
    });
  }
  tabs.forEach(tab => tab.addEventListener('click', () => applyFilter(tab.dataset.filter)));
  document.querySelectorAll('[data-filter-link]').forEach(link => {
    link.addEventListener('click', () => applyFilter(link.dataset.filterLink));
  });
