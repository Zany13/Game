// Знаходимо елементи на сторінці
const burgerBtn = document.getElementById('burger-btn');
const navMenu = document.getElementById('nav-menu');

// Додаємо подію кліку на кнопку бургера
burgerBtn.addEventListener('click', () => {
    // Перемикаємо клас 'active' для меню (відкриває/закриває)
    navMenu.classList.toggle('active');
    
    // Перемикаємо клас 'toggle' для кнопки (анімує лінії в хрестик)
    burgerBtn.classList.toggle('toggle');
});