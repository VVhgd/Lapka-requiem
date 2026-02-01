document.addEventListener('DOMContentLoaded', () => {
  const langBtn = document.getElementById('langBtn');
  if (!langBtn) return;

  // Get saved language from localStorage, default to 'uk'
  const savedLang = localStorage.getItem('siteLanguage') || 'uk';
  const isEnglish = savedLang === 'en';

  // Function to translate page
  const translatePage = (toEnglish) => {
    document.querySelectorAll('[data-uk]').forEach(el => {
      const uk = el.getAttribute('data-uk');
      const en = el.getAttribute('data-en');
      if (toEnglish && en) el.textContent = en;
      else if (!toEnglish && uk) el.textContent = uk;
    });

    // Translate placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const uk = el.getAttribute('data-i18n-placeholder');
      const en = el.getAttribute('data-i18n-placeholder-en');
      if (toEnglish && en) el.setAttribute('placeholder', en);
      else if (!toEnglish && uk) el.setAttribute('placeholder', uk);
    });

    // Translate alt attributes
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const uk = el.getAttribute('data-i18n-alt');
      const en = el.getAttribute('data-i18n-alt-en');
      if (toEnglish && en) el.setAttribute('alt', en);
      else if (!toEnglish && uk) el.setAttribute('alt', uk);
    });

    langBtn.textContent = toEnglish ? 'UA' : 'EN';
    localStorage.setItem('siteLanguage', toEnglish ? 'en' : 'uk');
  };

  // Apply saved language on page load
  if (isEnglish) {
    translatePage(true);
  }

  // Toggle language on button click
  langBtn.addEventListener('click', () => {
    const current = langBtn.textContent.trim();
    const toEn = current === 'EN';
    translatePage(toEn);
  });
});
