/**
 * VELO COMMUTER - ACCESSORIES STOREFRONT ENGINE
 * Live category filtering, real-time search, and sorting synced with index.html DOM cards.
 */

class StorefrontManager {
  constructor() {
    this.gridContainer = document.getElementById('products-grid');
    if (!this.gridContainer) return;

    this.cards = Array.from(this.gridContainer.querySelectorAll('.product-card'));
    this.searchInput = document.getElementById('store-search-input');
    this.sortSelect = document.getElementById('store-sort-select');
    this.resultsCountEl = document.getElementById('store-results-count');
    this.categoryRadios = document.querySelectorAll('input[name="cat-filter"]');

    this.activeCategory = 'all';
    this.searchQuery = '';
    this.sortBy = 'featured';

    this.cards.forEach((card, idx) => {
      card.dataset.originalIndex = idx;
      const priceText = card.querySelector('.product-price')?.innerText || '0';
      card.dataset.price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 0;
      const revText = card.querySelector('.reviews-count')?.innerText || '0';
      card.dataset.reviews = parseInt(revText.replace(/[^0-9]/g, ''), 10) || 0;
    });

    this.init();
  }

  init() {
    this.attachEventListeners();
    this.applyFilters();
  }

  applyFilters() {
    const q = this.searchQuery.toLowerCase().trim();
    let visibleCount = 0;

    const sorted = [...this.cards].sort((a, b) => {
      if (this.sortBy === 'price-low') {
        return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
      } else if (this.sortBy === 'price-high') {
        return parseFloat(b.dataset.price) - parseFloat(a.dataset.price);
      } else if (this.sortBy === 'rating') {
        return parseInt(b.dataset.reviews, 10) - parseInt(a.dataset.reviews, 10);
      }
      return parseInt(a.dataset.originalIndex, 10) - parseInt(b.dataset.originalIndex, 10);
    });

    sorted.forEach(card => {
      const cat = card.getAttribute('data-cat') || 'all';
      const title = (card.querySelector('.product-title')?.innerText || '').toLowerCase();
      const desc = (card.querySelector('.product-short-desc')?.innerText || '').toLowerCase();
      const badge = (card.querySelector('.product-badge')?.innerText || '').toLowerCase();

      const matchesCat = this.activeCategory === 'all' || cat === this.activeCategory;
      const matchesSearch = !q || title.includes(q) || desc.includes(q) || cat.includes(q) || badge.includes(q);

      if (matchesCat && matchesSearch) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }

      this.gridContainer.appendChild(card);
    });

    if (this.resultsCountEl) {
      this.resultsCountEl.textContent = `Showing ${visibleCount} of ${this.cards.length} verified commuter products`;
    }
  }

  attachEventListeners() {
    this.categoryRadios.forEach(radio => {
      radio.addEventListener('change', () => {
        if (!radio.checked) return;
        this.activeCategory = radio.id.replace('cat-filter-', '');
        this.applyFilters();
      });
    });

    if (this.searchInput) {
      this.searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value;
        this.applyFilters();
      });
    }

    if (this.sortSelect) {
      this.sortSelect.addEventListener('change', (e) => {
        this.sortBy = e.target.value;
        this.applyFilters();
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.storefrontManager = new StorefrontManager();
});
