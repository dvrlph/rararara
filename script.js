/* ============================================================
   ACT NORTH CAMPUS — script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAV SCROLL SHADOW + ACTIVE LINKS ── */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);

    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });

    backToTop.classList.toggle('visible', window.scrollY > 400);
  });


  /* ── 2. HAMBURGER MOBILE MENU ── */
  const hamburger = document.getElementById('hamburger');
  const drawer    = document.getElementById('mobile-drawer');

  hamburger.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    hamburger.classList.toggle('open', open);
  });

  drawer.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      drawer.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  document.addEventListener('click', e => {
    if (!navbar.contains(e.target) && !drawer.contains(e.target)) {
      drawer.classList.remove('open');
      hamburger.classList.remove('open');
    }
  });


  /* ── 3. STAT COUNTER ── */
  const statNums = document.querySelectorAll('.stat-num');
  let counted = false;

  const runCounters = () => {
    if (counted) return;
    const heroStats = document.querySelector('.hero-stats');
    if (!heroStats) return;
    if (heroStats.getBoundingClientRect().top < window.innerHeight) {
      counted = true;
      statNums.forEach(el => {
        const target = parseInt(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        let current = 0;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current.toLocaleString() + suffix;
          if (current >= target) clearInterval(timer);
        }, 28);
      });
    }
  };

  window.addEventListener('scroll', runCounters);
  runCounters();


  /* ── 4. PROGRAM FILTER ── */
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const progCards   = document.querySelectorAll('.prog-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.getAttribute('data-filter');
      progCards.forEach(card => {
        card.classList.toggle('hidden', f !== 'all' && card.getAttribute('data-dept') !== f);
      });
    });
  });


  /* ── 5. NEWS MODAL ── */
  const newsModal  = document.getElementById('news-modal');
  const newsClose  = document.getElementById('news-close');

  document.querySelectorAll('.news-item').forEach(item => {
    item.addEventListener('click', () => {
      document.getElementById('modal-tag').textContent   = item.dataset.tag;
      document.getElementById('modal-tag').className     = 'news-tag ' + item.dataset.tagclass;
      document.getElementById('modal-title').textContent = item.dataset.title;
      document.getElementById('modal-date').textContent  = item.dataset.mon + ' ' + item.dataset.day + ', 2026';
      document.getElementById('modal-body').textContent  = item.dataset.body;
      openModal(newsModal);
    });
  });

  newsClose.addEventListener('click', () => closeModal(newsModal));
  newsModal.addEventListener('click', e => { if (e.target === newsModal) closeModal(newsModal); });


  /* ── 6. INQUIRY MODAL ── */
  const inquiryModal = document.getElementById('inquiry-modal');
  const inquiryClose = document.getElementById('inquiry-close');
  const inquiryForm  = document.getElementById('inquiry-form');
  const formSuccess  = document.getElementById('form-success');

  const openInquiry = (type) => {
    document.getElementById('inquiry-title').textContent =
      type === 'info' ? 'Request Information' : 'Apply for Admission';
    inquiryForm.style.display = 'block';
    formSuccess.style.display = 'none';
    inquiryForm.reset();
    openModal(inquiryModal);
  };

  document.querySelectorAll('[data-modal="apply"]').forEach(el =>
    el.addEventListener('click', e => { e.preventDefault(); openInquiry('apply'); })
  );
  document.querySelectorAll('[data-modal="info"]').forEach(el =>
    el.addEventListener('click', e => { e.preventDefault(); openInquiry('info'); })
  );

  inquiryClose.addEventListener('click', () => closeModal(inquiryModal));
  inquiryModal.addEventListener('click', e => { if (e.target === inquiryModal) closeModal(inquiryModal); });

  inquiryForm.addEventListener('submit', e => {
    e.preventDefault();
    inquiryForm.style.display = 'none';
    formSuccess.style.display = 'block';
  });

  /* Pre-select program when "Learn More" is clicked */
  document.querySelectorAll('.prog-link').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const title = btn.closest('.prog-card').querySelector('h3').textContent;
      openInquiry('apply');
      const sel = inquiryForm.querySelector('#program-group select');
      if (sel) {
        const opt = Array.from(sel.options).find(o => o.text.includes(title.replace('BS ', '').substring(0, 15)));
        if (opt) sel.value = opt.value;
      }
    });
  });


  /* ── 7. MODAL HELPERS ── */
  const openModal = (m) => {
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const closeModal = (m) => {
    m.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal(newsModal);
      closeModal(inquiryModal);
    }
  });


  /* ── 8. BACK TO TOP ── */
  const backToTop = document.getElementById('back-to-top');
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

});
