/* ============================================================
   J SISTEMAS — script.js
   Comportamentos: header scroll, menu mobile, fade-in,
   contagem animada, formulário e nav ativa.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- HEADER: fundo ao rolar ---------- */
  const header = document.getElementById('header');

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveNav();
  };

  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- MENU MOBILE ---------- */
  const toggle = document.getElementById('menu-toggle');
  const nav    = document.getElementById('nav');

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Fechar ao clicar em link
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- NAV ATIVA por seção ---------- */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  function updateActiveNav () {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
    });
  }

  /* ---------- FADE-IN com IntersectionObserver ---------- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Adiciona delay escalonado por ordem dentro do container pai
        const siblings = [...entry.target.parentElement.querySelectorAll('.fade-in')];
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${idx * 80}ms`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  /* ---------- CONTAGEM ANIMADA dos stats ---------- */
  const statNums = document.querySelectorAll('.stat-num');

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => countObserver.observe(el));

  function animateCount (el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1600;   // ms
    const step     = 16;     // ~60 fps
    const steps    = duration / step;
    let   count    = 0;

    const tick = setInterval(() => {
      count += target / steps;
      el.textContent = Math.min(Math.round(count), target);
      if (Math.round(count) >= target) clearInterval(tick);
    }, step);
  }

  /* ---------- FORMULÁRIO ---------- */
  const form    = document.getElementById('contact-form');
  const formMsg = document.getElementById('form-msg');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name    = form.name.value.trim();
      const email   = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        showMsg('Por favor, preencha todos os campos.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showMsg('Informe um e-mail válido.', 'error');
        return;
      }

      // Simulação de envio — substitua por fetch real ou EmailJS
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Enviando…';

      setTimeout(() => {
        showMsg('✅ Mensagem enviada! Retornaremos em breve.', 'success');
        form.reset();
        btn.disabled = false;
        btn.textContent = 'Enviar Mensagem →';
      }, 1200);
    });
  }

  function showMsg (text, type) {
    formMsg.textContent = text;
    formMsg.style.color = type === 'error' ? '#ff6b6b' : '#4ade80';
  }

  function isValidEmail (email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* ---------- SMOOTH SCROLL para âncoras (fallback) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
