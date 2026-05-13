// 찜 버튼 토글
document.querySelectorAll('.wish').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    btn.classList.toggle('active');
    btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
  });
});

// 상품 카드 클릭 (실제 사이트에서는 라우터/링크로 교체)
document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    const name = card.querySelector('.card-name')?.textContent ?? '';
    console.log(`[VTR] 상품 클릭: ${name}`);
  });
});

// GNB 스크롤 효과
const gnb = document.querySelector('.gnb');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (gnb) gnb.style.boxShadow = y > 10 ? '0 1px 0 rgba(0,0,0,0.04)' : 'none';
});

// 모바일 메뉴 토글
const burger = document.querySelector('.gnb-burger');
const mobileMenu = document.querySelector('.mobile-menu');
const backdrop = document.querySelector('.mobile-menu-backdrop');
const closeBtn = document.querySelector('.mobile-menu-close');
const mobileLinks = document.querySelectorAll('.mobile-menu-nav a');

function openMenu() {
  burger?.classList.add('is-open');
  burger?.setAttribute('aria-expanded', 'true');
  mobileMenu?.classList.add('is-open');
  mobileMenu?.setAttribute('aria-hidden', 'false');
  backdrop?.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  burger?.classList.remove('is-open');
  burger?.setAttribute('aria-expanded', 'false');
  mobileMenu?.classList.remove('is-open');
  mobileMenu?.setAttribute('aria-hidden', 'true');
  backdrop?.classList.remove('is-open');
  document.body.style.overflow = '';
}

burger?.addEventListener('click', () => {
  burger.classList.contains('is-open') ? closeMenu() : openMenu();
});
closeBtn?.addEventListener('click', closeMenu);
backdrop?.addEventListener('click', closeMenu);
mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

// ESC로 닫기
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});

// URL hash가 #menu면 자동 오픈 (디버그/미리보기용)
if (window.location.hash === '#menu' || window.location.hash === '#__open-menu') {
  window.addEventListener('DOMContentLoaded', () => setTimeout(openMenu, 100));
}

// 호버 효과 강제 시연용 (#hover-demo)
if (window.location.hash === '#hover-demo') {
  window.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('force-hover');
  });
}
