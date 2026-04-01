document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  const searchGrid = document.getElementById('search-grid');

  function renderGrid(movies) {
    if (!movies || movies.length === 0) {
      searchGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; color: #9ca3af; padding: 3rem;">
          <h2 style="font-size: 1.5rem; margin-bottom: 0.5rem;">No results found</h2>
          <p>Please try a different search term</p>
        </div>
      `;
      return;
    }
    
    searchGrid.innerHTML = movies.map(m => `
      <a href="player.html?id=${m.id}" class="movie-card" style="width: 100%; aspect-ratio: 2/3;" onclick="addToContinueWatching(${m.id})">
        <img src="${m.image}" alt="${m.title}" style="height: 100%;" />
        <div class="movie-card-overlay">
          <h3 class="movie-card-title">${m.title}</h3>
          <p class="movie-card-category">${m.category}</p>
        </div>
      </a>
    `).join('');
  }

  // Initial render (show all or popular)
  renderGrid(moviesData);

  // Search logic
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
      renderGrid(moviesData); // Show all if empty
      return;
    }

    const filtered = moviesData.filter(movie => 
      movie.title.toLowerCase().includes(query) || 
      movie.category.toLowerCase().includes(query) ||
      movie.description.toLowerCase().includes(query)
    );
    
    renderGrid(filtered);
  });
});

// Helper to save to continue watching when clicking a poster from search
window.addToContinueWatching = function(id) {
  const movie = moviesData.find(m => m.id === parseInt(id));
  if (movie) {
    let cw = JSON.parse(localStorage.getItem('continueWatching') || '[]');
    cw = cw.filter(m => m.id !== movie.id);
    cw.unshift(movie);
    localStorage.setItem('continueWatching', JSON.stringify(cw));
  }
};
