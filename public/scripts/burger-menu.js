
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.main-header');
    if (!header) return;

    const burger = document.createElement('button');
    burger.className = 'burger-btn';
    burger.setAttribute('aria-label', 'Открыть меню');
    burger.innerHTML = '<span></span><span></span><span></span>';

    const navContainer = header.querySelector('.nav-container');
    navContainer.appendChild(burger);

    const overlay = document.createElement('div');
    overlay.className = 'mobile-nav-overlay';
    overlay.innerHTML = `
        <a href="/">Главная</a>
        <a href="/services">Услуги</a>
        <a href="/about">О нас</a>
        <a href="/gallery">Галерея</a>
        <a href="/contacts">Контакты</a>
        <a href="/cart">Корзина</a>
        <a href="/auth" class="btn-main" id="mobile-auth-btn">Войти</a>
    `;
    document.body.appendChild(overlay);

    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = overlay.classList.contains('active') ? 'hidden' : '';
    });

    overlay.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    function updateMobileAuth() {
        const desktopBtn = document.getElementById('auth-btn-container');
        const mobileBtn = document.getElementById('mobile-auth-btn');
        if (desktopBtn && mobileBtn) {
            const desktopLink = desktopBtn.querySelector('a');
            if (desktopLink) {
                mobileBtn.href = desktopLink.href;
                mobileBtn.textContent = desktopLink.textContent;
            }
        }
    }

    setTimeout(updateMobileAuth, 500);
    setTimeout(updateMobileAuth, 1500);
});
