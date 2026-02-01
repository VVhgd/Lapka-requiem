// Функціонал вподобаних тварин

function initFavoritesButton() {
  // Отримати дані про вподобаних з localStorage
  const favorites = JSON.parse(localStorage.getItem('favoritedAnimals')) || {};

  // Додати кнопку ❤️ до кожної карточки
  const animalCards = document.querySelectorAll('.animal-card');
  
  animalCards.forEach(card => {
    // Перевірити, чи вже є heart button на цій карточці
    if (card.querySelector('.heart-btn')) {
      return; // Пропустити якщо вже є
    }
    
    const animalName = card.getAttribute('data-animal-name');
    const animalType = card.getAttribute('data-animal-type');
    const animalImg = card.querySelector('img');
    const animalDescription = card.querySelector('p');
    
    // Перевірити, чи вже вподобана
    const isFavorited = favorites[animalName];
    
    // Create heart button
    const heartBtn = document.createElement('button');
    heartBtn.className = 'heart-btn' + (isFavorited ? ' active' : '');
    heartBtn.innerHTML = '<span class="heart-emoji">❤</span>';
    heartBtn.title = isFavorited ? 'Видалити з улюблених' : 'Додати в улюблені';
    heartBtn.setAttribute('aria-pressed', isFavorited ? 'true' : 'false');
    heartBtn.setAttribute('aria-label', 'Улюблені');
    heartBtn.type = 'button';
    
    heartBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      toggleFavorite(animalName, animalType, animalImg.src, animalDescription.textContent, heartBtn);
    }, { capture: true });
    
    // Додати кнопку в початок карточки щоб вона візуально була зверху
    if (card.firstChild) {
      card.insertBefore(heartBtn, card.firstChild);
    } else {
      card.appendChild(heartBtn);
    }

    // Тварин можна тільки усиновити, не купити — кнопка "Купити" не додається
  });
}

function toggleFavorite(name, type, image, description, button) {
  const favorites = JSON.parse(localStorage.getItem('favoritedAnimals')) || {};

  if (favorites[name]) {
    // Видалити з улюблених
    delete favorites[name];
    button.title = 'Додати в улюблені';
    button.classList.remove('active');
    button.setAttribute('aria-pressed', 'false');
  } else {
    // Додати в улюблені
    favorites[name] = {
      name: name,
      type: type,
      image: image,
      description: description,
      age: description.split(',')[0]
    };
    button.title = 'Видалити з улюблених';
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');

    // Play sound based on animal type
    if (type === 'dog') {
      playSound('sound/Ghab.mp3');
    } else if (type === 'cat') {
      playSound('sound/meow.mp3');
    }
  }

  localStorage.setItem('favoritedAnimals', JSON.stringify(favorites));

  // Перевірити, чи всі собаки вподобані
  checkAllDogsLiked();
}

function checkAllDogsLiked() {
  const favorites = JSON.parse(localStorage.getItem('favoritedAnimals')) || {};
  
  // Всі можливі собаки в каталозі
  const allPossibleDogs = ['Бро', 'Лаки', 'Рекс', 'Грета'];
  
  // Всі можливі коти в каталозі
  const allPossibleCats = ['Сніжок', 'Місяць'];
  
  // Перевірити, чи всі собаки вподобані
  let allDogsLiked = allPossibleDogs.every(dog => favorites[dog]);
  
  // Перевірити, чи ЖОДЕН кіт не вподобаний
  let noCatsLiked = !allPossibleCats.some(cat => favorites[cat]);
  
  // Якщо ВСІ собаки вподобані І ЖОДЕН кіт НЕ вподобаний - включити посхалку
  if (allDogsLiked && noCatsLiked) {
    playPochalko();
  }
}

function playSound(soundFile) {
  const audio = new Audio(soundFile);
  audio.volume = 0.8;
  audio.play().catch(e => console.log('Не вдалось включити звук:', e));
}

function playPochalko() {
  // Перевірити, чи вже грає музика
  const existingAudio = document.getElementById('pochalko-audio');
  if (existingAudio && !existingAudio.ended) return;

  const audio = new Audio('sound/Pochalko.mp3');
  audio.id = 'pochalko-audio';
  audio.volume = 0.8;
  audio.play().catch(e => console.log('Не вдалось включити Pochalko:', e));
}

// Ініціалізація при завантаженні сторінки
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFavoritesButton);
} else {
  initFavoritesButton();
}
