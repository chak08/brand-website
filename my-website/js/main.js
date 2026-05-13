/* NEURAL.FRAME — Main JS */

/* ─── Nav toggle ─── */
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');
if (navToggle) {
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

/* ─── Active nav link ─── */
(function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });
})();

/* ─── Scroll reveal ─── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ─── Counter animation ─── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const dur    = 1600;
  const step   = 16;
  const inc    = target / (dur / step);
  let cur = 0;
  const interval = setInterval(() => {
    cur += inc;
    if (cur >= target) { cur = target; clearInterval(interval); }
    el.textContent = Math.floor(cur).toLocaleString() + suffix;
  }, step);
}
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); counterObserver.unobserve(e.target); } });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

/* ─── Vote system ─── */
(function initVotes() {
  const stored = JSON.parse(localStorage.getItem('nf_votes') || '{}');
  const totalKey = 'nf_totals';
  const stored_totals = JSON.parse(localStorage.getItem(totalKey) || '{}');

  document.querySelectorAll('.vote-btn').forEach(btn => {
    const card = btn.closest('.vote-card');
    const id   = btn.dataset.id;
    const base = parseInt(btn.dataset.base || '0', 10);

    if (!stored_totals[id]) stored_totals[id] = base;

    const bar   = card.querySelector('.vote-bar');
    const count = card.querySelector('.vote-count');

    function render() {
      const total = stored_totals[id];
      const maxVotes = 3000;
      const pct = Math.min((total / maxVotes) * 100, 100);
      if (bar)   bar.style.width = pct + '%';
      if (count) count.textContent = total.toLocaleString() + ' VOTES';
      if (stored[id]) { btn.innerHTML = '<span>✓ 투표 완료</span>'; btn.classList.add('voted'); btn.disabled = true; }
    }

    render();

    btn.addEventListener('click', () => {
      if (stored[id]) return;
      stored[id] = true;
      stored_totals[id] = (stored_totals[id] || base) + 1;
      localStorage.setItem('nf_votes', JSON.stringify(stored));
      localStorage.setItem(totalKey, JSON.stringify(stored_totals));
      render();
      showToast('투표가 완료되었습니다!');
    });
  });
})();

/* ─── Toast notification ─── */
function showToast(msg) {
  let toast = document.getElementById('nf-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'nf-toast';
    Object.assign(toast.style, {
      position: 'fixed', bottom: '32px', right: '32px', zIndex: '9999',
      background: 'rgba(12,12,28,0.95)', border: '1px solid rgba(0,245,255,0.4)',
      color: '#00f5ff', fontFamily: "'Orbitron', sans-serif", fontSize: '0.72rem',
      letterSpacing: '0.1em', padding: '14px 24px', borderRadius: '2px',
      boxShadow: '0 0 20px rgba(0,245,255,0.3)', transition: 'opacity 0.3s, transform 0.3s',
      opacity: '0', transform: 'translateY(12px)',
    });
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateY(12px)'; }, 2500);
}

/* ─── Form submit ─── */
document.querySelectorAll('form.cyber-form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.innerHTML = '<span>처리중...</span>';
    setTimeout(() => {
      form.style.display = 'none';
      const success = form.nextElementSibling;
      if (success && success.classList.contains('success-banner')) success.classList.add('show');
    }, 1200);
  });
});

/* ─── Upload area ─── */
document.querySelectorAll('.upload-area').forEach(area => {
  const input = area.querySelector('input[type="file"]');
  area.addEventListener('click', () => input && input.click());
  area.addEventListener('dragover', e => { e.preventDefault(); area.style.borderColor = '#00f5ff'; });
  area.addEventListener('dragleave', () => area.style.borderColor = '');
  area.addEventListener('drop', e => {
    e.preventDefault(); area.style.borderColor = '';
    if (input && e.dataTransfer.files[0]) {
      input.files = e.dataTransfer.files;
      const name = e.dataTransfer.files[0].name;
      area.querySelector('.upload-text').innerHTML = `<strong>${name}</strong> 업로드 완료`;
    }
  });
  if (input) input.addEventListener('change', () => {
    if (input.files[0]) area.querySelector('.upload-text').innerHTML = `<strong>${input.files[0].name}</strong> 업로드 완료`;
  });
});

/* ─── Film Auto Slider — pure CSS animation, no JS needed ─── */

/* ─── Parallax hero orbs (subtle) ─── */
document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth  - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  document.querySelectorAll('.hero-bg').forEach(el => {
    el.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
  });
});
