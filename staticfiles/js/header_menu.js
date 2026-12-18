function toggleBurgerMenu() {
    const burgerMenu = document.querySelector('.burger_menu');
    if (!burgerMenu) {
        return;
    }

    burgerMenu.classList.toggle('burger_menu-open');
    const burger = document.querySelector('.burger');
    if (burger && burger.hasAttribute('data-menu-toggle')) {
        burger.setAttribute('aria-expanded', burgerMenu.classList.contains('burger_menu-open'));
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const burger = document.querySelector('.burger');
    const burgerMenu = document.querySelector('.burger_menu');
    if (!burger || !burgerMenu) {
        return;
    }

    if (burger.hasAttribute('data-menu-toggle')) {
        burger.addEventListener('click', toggleBurgerMenu);
        burger.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleBurgerMenu();
            }
        });
    }

    const burgerOptions = document.querySelectorAll('.burger_menu li');

    burgerOptions.forEach(option => {
        option.addEventListener('click', () => {
            burgerMenu.classList.remove('burger_menu-open');
            burger.setAttribute('aria-expanded', 'false');
        });
    });

    document.addEventListener('click', function (event) {
        if (!burger.contains(event.target) && !burgerMenu.contains(event.target)) {
            burgerMenu.classList.remove('burger_menu-open');
            burger.setAttribute('aria-expanded', 'false');
        }
    });
});