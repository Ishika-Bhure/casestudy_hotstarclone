document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Setup Banner
  const bannerSection = document.getElementById('banner-section');
  let currentBannerIndex = 0;
  
  function renderBanner() {
    if (!moviesData || moviesData.length === 0) return;
    const movie = moviesData[currentBannerIndex];
    bannerSection.innerHTML = `
      <div class="banner" style="background-image: url('${movie.banner || movie.image}')">
        <div class="banner-overlay" style="position: absolute; inset: 0;"></div>
        <div class="banner-content">
          <h1 class="banner-title">${movie.title}</h1>
          <p class="banner-desc">${movie.description}</p>
          <div class="banner-buttons">
            <a href="player.html?id=${movie.id}" class="btn-primary">
              <i class="fa-solid fa-play"></i> Watch Now
            </a>
            <button class="btn-secondary" onclick='addToMyList(${movie.id})'>
              <i class="fa-solid fa-plus"></i> <span style="margin-left:8px;" class="hidden-mobile">Add to List</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }
  
  renderBanner();
  
  // Rotate Banner every 5 seconds
  setInterval(() => {
    currentBannerIndex = (currentBannerIndex + 1) % moviesData.length;
    renderBanner();
  }, 5000);

  // 2. Setup Rows
  const rowsSection = document.getElementById('rows-section');
  
  function generateRowHTML(title, movies) {
    if (!movies || movies.length === 0) return '';
    
    let postersHTML = movies.map(m => `
      <a href="player.html?id=${m.id}" class="movie-card" onclick="addToContinueWatching(${m.id})">
        <img src="${m.image}" alt="${m.title}" />
        <div class="movie-card-overlay">
          <h3 class="movie-card-title">${m.title}</h3>
          <p class="movie-card-category">${m.category}</p>
        </div>
      </a>
    `).join('');

    return `
      <div class="row-container">
        <h2 class="row-title" style="color: white; margin-bottom: 0.5rem; display:inline-block; border-bottom: 2px solid transparent; transition: border-color 0.3s;" onmouseover="this.style.borderColor='#3b82f6'" onmouseout="this.style.borderColor='transparent'">${title}</h2>
        <div style="position:relative; group;">
          <div class="row-posters">
            ${postersHTML}
          </div>
        </div>
      </div>
    `;
  }

  // Categories
  const cw = JSON.parse(localStorage.getItem('continueWatching') || '[]');
  const ml = JSON.parse(localStorage.getItem('myList') || '[]');
  const trending = moviesData.filter(m => m.category === 'Trending' || m.category === 'Action');
  const popular = moviesData.filter(m => m.category === 'Popular' || m.category === 'Comedy');
  const action = moviesData.filter(m => m.category === 'Action');
  
  let allRowsHTML = '';
  if (cw.length > 0) allRowsHTML += generateRowHTML("Continue Watching", cw);
  if (ml.length > 0) allRowsHTML += generateRowHTML("My List", ml);
  
  allRowsHTML += generateRowHTML("Latest & Trending", trending);
  allRowsHTML += generateRowHTML("Popular Shows", popular);
  allRowsHTML += generateRowHTML("Action Movies", action);
  allRowsHTML += generateRowHTML("Top Picks For You", [...moviesData].reverse());
  
  rowsSection.innerHTML = allRowsHTML;
  
  // Call setupRowScrolls if implementing custom scroll arrows (optional, native scroll works too)
});

// Helper to save to continue watching when clicking a poster
window.addToContinueWatching = function(id) {
  const movie = moviesData.find(m => m.id === parseInt(id));
  if (movie) {
    let cw = JSON.parse(localStorage.getItem('continueWatching') || '[]');
    // remove if exists
    cw = cw.filter(m => m.id !== movie.id);
    // add to front
    cw.unshift(movie);
    localStorage.setItem('continueWatching', JSON.stringify(cw));
  }
};
