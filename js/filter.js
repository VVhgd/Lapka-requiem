// Функціонал фільтрації тварин

document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const adoptCards = document.querySelectorAll('.animal-card');

  if (filterButtons.length === 0 || adoptCards.length === 0) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Видалити активний клас зі всіх кнопок
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Додати активний клас до натиснутої кнопки
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      // Фільтрувати картки
      adoptCards.forEach(card => {
        if (filterValue === 'all') {
          card.classList.remove('hidden');
        } else {
          const cardType = card.getAttribute('data-animal-type');
          if (cardType === filterValue) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        }
      });
    });
  });
});
