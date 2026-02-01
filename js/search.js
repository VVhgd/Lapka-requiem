// Enhanced search with animations and better UX
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const categorySelect = document.getElementById('categorySelect');
  const sortSelect = document.getElementById('sortSelect');
  let allProducts = [];
  let searchTimeout;

  // Wait for products to be loaded in cart.js
  let waitCount = 0;
  const waitForProducts = setInterval(() => {
    const products = document.querySelectorAll('.product-card');
    if (products.length > 0) {
      allProducts = Array.from(products);
      setupSearchAndSort();
      clearInterval(waitForProducts);
    }
    waitCount++;
    if (waitCount > 50) clearInterval(waitForProducts); // Stop after 5 seconds
  }, 100);

  function setupSearchAndSort() {
    if (!searchInput || !sortSelect) return;

    // Debounced search for better performance
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        filterAndSort();
      }, 250);
    });

    if (categorySelect) {
      categorySelect.addEventListener('change', filterAndSort);
    }

    sortSelect.addEventListener('change', filterAndSort);

    // Update placeholder based on language
    function updatePlaceholder() {
      const lang = localStorage.getItem('siteLanguage') || 'uk';
      if (lang === 'en') {
        searchInput.placeholder = 'Search products...';
      } else {
        searchInput.placeholder = 'Пошук товарів...';
      }
    }
    updatePlaceholder();
    // Apply current filter after setup
    filterAndSort();
  }

  function filterAndSort() {
    // Get fresh product list each time
    const freshProducts = Array.from(document.querySelectorAll('.product-card'));
    if (freshProducts.length === 0) return;

    const searchTerm = (searchInput?.value || '').toLowerCase().trim();
    const selectedCategory = categorySelect?.value || 'all';
    const sortType = sortSelect?.value || 'default';
    const grid = document.querySelector('.products-grid');

    // Filter products by title, description, search term, and category
    const filtered = freshProducts.filter(card => {
      const title = card.querySelector('.product-title h3')?.textContent.toLowerCase() || '';
      const desc = card.querySelector('.product-desc p')?.textContent.toLowerCase() || '';
      const category = card.getAttribute('data-category') || '';

      const matchesSearch = title.includes(searchTerm) || desc.includes(searchTerm) || category.toLowerCase().includes(searchTerm);
      const matchesCategory = selectedCategory === 'all' || category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    // Sort products
    const sorted = [...filtered].sort((a, b) => {
      const getPrice = (card) => parseFloat(card.querySelector('.price')?.textContent.replace('$', '') || 0);
      const getName = (card) => card.querySelector('.product-title h3')?.textContent || '';

      switch (sortType) {
        case 'price-low':
          return getPrice(a) - getPrice(b);
        case 'price-high':
          return getPrice(b) - getPrice(a);
        case 'name':
          return getName(a).localeCompare(getName(b), 'uk');
        default:
          return 0;
      }
    });

    // Hide/show products instead of cloning (simpler and works better)
    if (grid) {
      const productIds = new Set(sorted.map((p, i) => freshProducts.indexOf(p)));
      
      freshProducts.forEach((card, index) => {
        if (productIds.has(index)) {
          card.style.display = '';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
        }
      });
      
      // Show "no results" message if needed
      const noResultsDiv = grid.querySelector('.no-results');
      if (noResultsDiv) noResultsDiv.remove();
      
      if (sorted.length === 0 && (searchTerm || selectedCategory !== 'all')) {
        const noResults = document.createElement('div');
        noResults.className = 'no-results';
        noResults.style.cssText = `
          grid-column: 1 / -1;
          padding: 60px 20px;
          text-align: center;
          color: #999;
          font-size: 18px;
          font-weight: 500;
        `;
        const lang = localStorage.getItem('siteLanguage') === 'en' ? 'en' : 'uk';
        const text = lang === 'en' ? 'No products found' : 'Товарів не знайдено';
        noResults.textContent = text;
        grid.appendChild(noResults);
      }
    }
  }
});

