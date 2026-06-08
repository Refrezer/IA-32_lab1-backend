const burgerBtn = document.getElementById('burgerBtn');
const navMenu = document.getElementById('navMenu');

// При кліку на бургер додаємо або забираємо клас 'active'
burgerBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});