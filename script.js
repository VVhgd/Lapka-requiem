 // Цей файл містить основні JavaScript функції для веб-сайту.
// Тут продемонстровано роботу з DOM, обробку подій та базові анімації.

// Очікуємо завантаження DOM перед виконанням коду
document.addEventListener('DOMContentLoaded', () => {
  // Знаходимо всі елементи слайдера
  const items = document.querySelectorAll('.item');
  if (!items || items.length === 0) return;

  let index = 0;

  // Функція для показу слайда за індексом
  function showSlide(i) {
    // Прибираємо клас 'active' з усіх елементів
    items.forEach(item => item.classList.remove('active'));
    // Додаємо клас 'active' до поточного елемента
    if (items[i]) items[i].classList.add('active');
  }

  // Знаходимо кнопки навігації
  const leftBtn = document.querySelector('.left');
  const rightBtn = document.querySelector('.right');

  // Обробник для лівої кнопки (попередній слайд)
  if (leftBtn) leftBtn.addEventListener('click', () => {
    index = (index - 1 + items.length) % items.length; // Циклічна навігація
    showSlide(index);
  });

  // Обробник для правої кнопки (наступний слайд)
  if (rightBtn) rightBtn.addEventListener('click', () => {
    index = (index + 1) % items.length; // Циклічна навігація
    showSlide(index);
  });

  // Автоматичне переключення слайдів кожні 4 секунди
  setInterval(() => {
    index = (index + 1) % items.length;
    showSlide(index);
  }, 4000);
});

// Функціональність кнопки "Усиновити" — делегований обробник щоб працювало на всіх сторінках і для динамічно доданих кнопок
document.addEventListener('click', function(e) {
  const btn = e.target.closest('.adopt-btn, .adopt-btn-fav');
  if (!btn) return;
  
  e.preventDefault();
  const animalName = btn.getAttribute('data-animal-name') || btn.getAttribute('data-name') || '';

  // Показати повідомлення
  const message = `🐾 Дякуємо за інтерес до ${animalName}! Будь ласка, заповніть форму усиновлення на сторінці "Заявка".`;
  alert(message);
  // Перенаправити на сторінку apply.html
  window.location.href = 'apply.html';
}, false);

