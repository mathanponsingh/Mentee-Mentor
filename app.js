// InsightFlow Core Application Logic

document.addEventListener('DOMContentLoaded', () => {
  // Application State
  const state = {
    articles: [],
    filteredArticles: [],
    searchQuery: '',
    sortBy: 'newest',
    theme: 'dark'
  };

  // DOM Elements
  const themeToggleBtn = document.getElementById('theme-toggle');
  const searchInput = document.getElementById('search-input');
  const searchClearBtn = document.getElementById('search-clear-btn');
  const sortSelect = document.getElementById('sort-select');
  const articlesGrid = document.getElementById('articles-grid');
  const skeletonGrid = document.getElementById('skeleton-grid');
  const heroSection = document.getElementById('hero-section');
  const emptyState = document.getElementById('empty-state');
  const resetSearchBtn = document.getElementById('reset-search-btn');
  const articlesCount = document.getElementById('articles-count');
  
  // File Loading Elements
  const localFileBanner = document.getElementById('local-file-banner');
  const dropZone = document.getElementById('drop-zone');
  const jsonFileInput = document.getElementById('json-file-input');
  const importTriggerBtn = document.getElementById('import-trigger-btn');
  const gridTitle = document.getElementById('grid-title');

  // --- Theme Management ---
  function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
  }

  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  themeToggleBtn.addEventListener('click', () => {
    const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  });

  // --- Date Parsing and Formatting ---
  function parseArticleDate(article) {
    // Attempt parsing from 'createdAt.$date' first, then 'time'
    if (article.createdAt && article.createdAt.$date) {
      return new Date(article.createdAt.$date);
    }
    if (article.time) {
      return new Date(article.time);
    }
    return new Date(0); // Fallback for invalid dates
  }

  function formatDisplayDate(date) {
    if (isNaN(date.getTime())) return 'Unknown Date';
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    });
  }

  // --- Fallback Initials & Gradient Generator ---
  // Generates a deterministic gradient based on the article's title
  function generateTitleGradient(title) {
    let hash = 0;
    for (let i = 0; i < title.length; i++) {
      hash = title.charCodeAt(i) + ((hash << 5) - hash);
    }
    const h1 = Math.abs(hash) % 360;
    const h2 = (h1 + 45) % 360;
    return `linear-gradient(135deg, hsl(${h1}, 65%, 45%) 0%, hsl(${h2}, 75%, 25%) 100%)`;
  }

  function getTitleInitials(title) {
    if (!title) return 'IF';
    const words = title.trim().split(/\s+/).filter(w => w.length > 0);
    if (words.length === 1) return words[0].substring(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  // --- Article Filtering & Sorting Logic ---
  function applyFiltersAndSort() {
    // 1. Filter articles based on search query
    const query = state.searchQuery.toLowerCase().trim();
    if (query === '') {
      state.filteredArticles = [...state.articles];
    } else {
      state.filteredArticles = state.articles.filter(article => {
        const titleMatch = article.title && article.title.toLowerCase().includes(query);
        const descMatch = article.description && article.description.toLowerCase().includes(query);
        return titleMatch || descMatch;
      });
    }

    // 2. Sort articles
    state.filteredArticles.sort((a, b) => {
      const dateA = parseArticleDate(a);
      const dateB = parseArticleDate(b);

      switch (state.sortBy) {
        case 'newest':
          return dateB - dateA;
        case 'oldest':
          return dateA - dateB;
        case 'title-asc':
          return (a.title || '').localeCompare(b.title || '');
        case 'title-desc':
          return (b.title || '').localeCompare(a.title || '');
        default:
          return dateB - dateA;
      }
    });

    renderArticles();
  }

  // --- UI Render Functions ---
  function renderArticles() {
    const totalCount = state.filteredArticles.length;
    articlesCount.textContent = `Showing ${totalCount} article${totalCount === 1 ? '' : 's'}`;

    // Hide or show empty state
    if (totalCount === 0) {
      heroSection.style.display = 'none';
      articlesGrid.style.display = 'none';
      emptyState.style.display = 'flex';
      return;
    }

    emptyState.style.display = 'none';

    // Show Hero/Featured section only when there's no active search filter
    // The hero displays the latest article overall
    if (state.searchQuery === '' && state.articles.length > 0) {
      // Find the absolute latest article from the original unfiltered pool
      const sortedOriginal = [...state.articles].sort((a, b) => parseArticleDate(b) - parseArticleDate(a));
      const featured = sortedOriginal[0];
      
      renderHero(featured);
      heroSection.style.display = 'block';
      gridTitle.textContent = 'More Updates';
      
      // Render remaining articles in the grid, excluding the featured one
      const remainingArticles = state.filteredArticles.filter(item => {
        // Match by _id if possible, otherwise by title + time
        const idMatch = item._id?.$oid && featured._id?.$oid ? item._id.$oid === featured._id.$oid : false;
        const fallbackMatch = item.title === featured.title && item.time === featured.time;
        return !(idMatch || fallbackMatch);
      });
      
      if (remainingArticles.length === 0) {
        articlesGrid.style.display = 'none';
        gridTitle.style.display = 'none';
      } else {
        renderGrid(remainingArticles);
        articlesGrid.style.display = 'grid';
        gridTitle.style.display = 'block';
      }
    } else {
      // If searching, hide hero and show everything in the grid
      heroSection.style.display = 'none';
      gridTitle.textContent = 'Search Results';
      gridTitle.style.display = 'block';
      renderGrid(state.filteredArticles);
      articlesGrid.style.display = 'grid';
    }
  }

  function renderHero(article) {
    const dateStr = formatDisplayDate(parseArticleDate(article));
    const imageHtml = article.image 
      ? `<img src="${article.image}" alt="${article.imageAlt || article.title}" class="hero-img" loading="lazy">`
      : `<div class="hero-fallback-gradient" style="background: ${generateTitleGradient(article.title)}">
           <div class="fallback-pattern"></div>
           <div class="hero-fallback-initials">${getTitleInitials(article.title)}</div>
         </div>`;

    heroSection.innerHTML = `
      <div class="hero-card glass-panel">
        <div class="hero-img-container">
          ${imageHtml}
          <div class="hero-card-glow"></div>
        </div>
        <div class="hero-content">
          <span class="tag-featured">
            <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            Featured Article
          </span>
          <a href="${article.link}" target="_blank" rel="noopener noreferrer">
            <h1 class="hero-title">${article.title}</h1>
          </a>
          <p class="hero-desc">${article.description || 'No description provided.'}</p>
          <div class="hero-footer">
            <span class="meta-time">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              ${dateStr}
            </span>
            <a href="${article.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              Read Original
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
          </div>
        </div>
      </div>
    `;
  }

  function renderGrid(articlesList) {
    articlesGrid.innerHTML = articlesList.map(article => {
      const dateStr = formatDisplayDate(parseArticleDate(article));
      const imageHtml = article.image
        ? `<img src="${article.image}" alt="${article.imageAlt || article.title}" class="card-img" loading="lazy">`
        : `<div class="card-fallback-gradient" style="background: ${generateTitleGradient(article.title)}">
             <div class="card-fallback-initials">${getTitleInitials(article.title)}</div>
           </div>`;

      return `
        <article class="card glass-panel">
          <div class="card-img-container">
            ${imageHtml}
          </div>
          <div class="card-content">
            <a href="${article.link}" target="_blank" rel="noopener noreferrer">
              <h3 class="card-title">${article.title}</h3>
            </a>
            <p class="card-desc">${article.description || 'No description provided.'}</p>
            <div class="card-footer">
              <span class="meta-time">
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                ${dateStr}
              </span>
              <a href="${article.link}" target="_blank" rel="noopener noreferrer" class="card-btn">
                Read Article
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // --- Filtering / Searching Event Listeners ---
  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    
    // Toggle clear search button visibility
    if (state.searchQuery.length > 0) {
      searchClearBtn.style.display = 'flex';
    } else {
      searchClearBtn.style.display = 'none';
    }
    
    applyFiltersAndSort();
  });

  searchClearBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    searchClearBtn.style.display = 'none';
    searchInput.focus();
    applyFiltersAndSort();
  });

  sortSelect.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    applyFiltersAndSort();
  });

  resetSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.searchQuery = '';
    searchClearBtn.style.display = 'none';
    applyFiltersAndSort();
  });

  // --- Custom File Importing Events ---
  // Allow opening file explorer via floating panel trigger button
  importTriggerBtn.addEventListener('click', () => {
    jsonFileInput.click();
  });

  // File selection handler
  jsonFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleJsonFile(file);
  });

  // Drag and drop event listeners
  ['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropZone.classList.add('dragover');
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropZone.classList.remove('dragover');
    }, false);
  });

  dropZone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const file = dt.files[0];
    if (file) handleJsonFile(file);
  });

  function handleJsonFile(file) {
    if (file.type !== 'application/json' && !file.name.endsWith('.json')) {
      alert('Error: Please upload a valid JSON file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        let data = JSON.parse(event.target.result);
        
        // Wrap single object in array if the user uploaded just one article
        if (!Array.isArray(data)) {
          if (data && typeof data === 'object' && (data.title || data.link)) {
            data = [data];
          } else {
            throw new Error('JSON is not in the correct schema.');
          }
        }

        // Quick structural schema check
        if (data.length > 0 && !data[0].title) {
          throw new Error('JSON objects do not match target schema (missing "title" key).');
        }

        // Hide warning banner since we successfully loaded a local file
        localFileBanner.style.display = 'none';
        
        // Update application state and render
        state.articles = data;
        applyFiltersAndSort();
      } catch (err) {
        alert(`Failed to parse JSON file: ${err.message}`);
      }
    };
    reader.readAsText(file);
  }

  // --- Initial Data Load (Fetching articles.json) ---
  function loadArticles() {
    skeletonGrid.style.display = 'grid';
    articlesGrid.style.display = 'none';
    heroSection.style.display = 'none';
    emptyState.style.display = 'none';

    // Adding a minor visual delay so that the skeleton shimmer shows briefly
    setTimeout(() => {
      fetch('articles.json')
        .then(response => {
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          return response.json();
        })
        .then(data => {
          // Normalize dynamic inputs (ensure it's an array)
          let normalizedData = Array.isArray(data) ? data : [data];
          
          state.articles = normalizedData;
          
          // Hide skeleton loader and render
          skeletonGrid.style.display = 'none';
          localFileBanner.style.display = 'none'; // loaded successfully, hide banner
          applyFiltersAndSort();
        })
        .catch(error => {
          console.warn('Auto-loading articles.json failed or blocked by CORS:', error);
          
          // Disable skeleton loaders and show instructions banner
          skeletonGrid.style.display = 'none';
          localFileBanner.style.display = 'flex';
          articlesCount.textContent = 'No database loaded';
        });
    }, 600); // 600ms aesthetic shimmer delay
  }

  // Initializing App
  initTheme();
  loadArticles();
});
