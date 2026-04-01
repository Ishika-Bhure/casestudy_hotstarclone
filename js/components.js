// Navbar Scroll Effect
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }
});

// Common utility to add to 'My List'
function addToMyList(movieId) {
  let list = JSON.parse(localStorage.getItem('myList') || '[]');
  if (!list.find(m => m.id === movieId)) {
    const movie = window.moviesData ? window.moviesData.find(m => m.id === movieId) : null;
    if (movie) {
      list.push(movie);
      localStorage.setItem('myList', JSON.stringify(list));
      alert('Added to My List');
    }
  } else {
    alert('Already in My List');
  }
}

// Custom Row scrolling logic
function setupRowScrolls() {
  document.querySelectorAll('.row-container').forEach(container => {
    const leftBtn = container.querySelector('.btn-scroll-left');
    const rightBtn = container.querySelector('.btn-scroll-right');
    const postersContainer = container.querySelector('.row-posters');

    if (leftBtn && rightBtn && postersContainer) {
      leftBtn.addEventListener('click', () => {
        postersContainer.scrollBy({ left: -postersContainer.clientWidth + 50, behavior: 'smooth' });
      });
      rightBtn.addEventListener('click', () => {
        postersContainer.scrollBy({ left: postersContainer.clientWidth - 50, behavior: 'smooth' });
      });
    }
  });
}
