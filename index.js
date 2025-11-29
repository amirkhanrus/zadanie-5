document.addEventListener('DOMContentLoaded', function() {
    const burgerMenu = document.getElementById('burgerMenu');
    const menu = document.getElementById('menu');
    
    burgerMenu.addEventListener('click', function() {
        // Переключаем классы для меню и бургера
        menu.classList.toggle('active');
        burgerMenu.classList.toggle('active');
    });
    
    // Закрытие меню при клике вне его области
    document.addEventListener('click', function(event) {
        if (!burgerMenu.contains(event.target) && !menu.contains(event.target)) {
            menu.classList.remove('active');
            burgerMenu.classList.remove('active');
        }
    });
});