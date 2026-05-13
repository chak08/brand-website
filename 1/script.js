// 찜하기 버튼 토글
document.querySelectorAll('.wish-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.toggle('active');
        btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
    });
});

// 장바구니 버튼 클릭
const cartBtn = document.querySelector('.cart-btn');
const cartCount = document.querySelector('.cart-count');
let count = parseInt(cartCount.textContent);

cartBtn.addEventListener('click', () => {
    alert(`장바구니에 ${count}개의 상품이 있습니다.`);
});

// 상품 카드 클릭
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
        const name = card.querySelector('.product-name').textContent;
        alert(`'${name}' 상품 상세 페이지로 이동합니다.`);
    });
});

// 카테고리 카드 클릭
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', (e) => {
        e.preventDefault();
        const name = card.querySelector('h3').textContent;
        alert(`'${name}' 카테고리로 이동합니다.`);
    });
});

// 히어로 버튼
document.querySelectorAll('.hero-buttons .btn').forEach(btn => {
    btn.addEventListener('click', () => {
        alert(`${btn.textContent} 버튼이 클릭되었습니다!`);
    });
});

// 스크롤 시 헤더 그림자 추가
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
        header.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
    } else {
        header.style.boxShadow = 'none';
    }
});
