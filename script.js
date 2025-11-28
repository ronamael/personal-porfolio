
(function () {

  const themeButtons = document.querySelectorAll('#themeToggle');
  const body = document.getElementById('page');
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  const yearEls = [document.getElementById('year'), document.getElementById('year2'), document.getElementById('year3'), document.getElementById('year4')];
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');

 
  const y = new Date().getFullYear();
  yearEls.forEach(el => { if (el) el.textContent = y; });

 
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      themeButtons.forEach(b => b.textContent = '☀️');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      themeButtons.forEach(b => b.textContent = '🌙');
    }
  }

  const saved = localStorage.getItem('theme') || 'light';
  applyTheme(saved);

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const current = localStorage.getItem('theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  });


  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      if (mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
      }
    });
  }


  function reveal() {
    const items = document.querySelectorAll('.fade-in');
    const h = window.innerHeight;
    items.forEach(i => {
      const rect = i.getBoundingClientRect();
      if (rect.top < h - 60) {
        i.classList.add('show');
      }
    });
  }
  window.addEventListener('scroll', reveal);
  window.addEventListener('load', reveal);


  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
     
      if (formMsg) {
        formMsg.classList.remove('hidden');
        formMsg.textContent = 'Thank you! Your message was received (placeholder).';
        form.reset();
        setTimeout(() => formMsg.classList.add('hidden'), 4000);
      }
    });
  }


  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(a => {
    const href = a.getAttribute('href');
    if (href === window.location.pathname.split('/').pop() || (href === 'index.html' && (window.location.pathname === '/' || window.location.pathname.endsWith('index.html')))) {
      a.classList.add('active');
    }
  });

})();
