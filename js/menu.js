// Функціональність мобільного меню
// Цей файл демонструє роботу з DOM елементами, обробку подій та управління класами CSS

document.addEventListener('DOMContentLoaded', () => {
  // Знаходимо елементи меню
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  // Перевіряємо, чи існують елементи
  if (!menuToggle || !navMenu) return;

  // Обробник кліку на кнопку меню
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation(); // Запобігаємо спливанню події
    navMenu.classList.toggle('active'); // Перемикаємо клас активності меню
    menuToggle.classList.toggle('active'); // Перемикаємо клас активності кнопки
  });

  // Закриваємо меню при кліку на посилання
  const menuLinks = navMenu.querySelectorAll('a');
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active'); // Прибираємо клас активності меню
      menuToggle.classList.remove('active'); // Прибираємо клас активності кнопки
    });
  });

  // Закриваємо меню при кліку поза ним
  document.addEventListener('click', (e) => {
    if (!e.target.closest('header')) { // Перевіряємо, чи клік був поза хедером
      navMenu.classList.remove('active');
      menuToggle.classList.remove('active');
    }
  });
});
