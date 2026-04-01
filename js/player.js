document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const movieId = parseInt(urlParams.get('id'));
  const videoWrapper = document.getElementById('video-wrapper');

  if (!movieId || !moviesData) {
    videoWrapper.innerHTML = `<div style="color:white; display:flex; align-items:center; justify-content:center; height:100%;">Movie not found.</div>`;
    return;
  }

  const movie = moviesData.find(m => m.id === movieId);
  if (movie && movie.trailer) {
    // Generate YouTube iframe embed URL correctly
    // It's usually already in embed format in moviesData
    videoWrapper.innerHTML = `
      <iframe 
        src="${movie.trailer}?autoplay=1&mute=0" 
        title="${movie.title}" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
        allowfullscreen>
      </iframe>
    `;
    document.title = `${movie.title} - Playing`;
  } else {
    videoWrapper.innerHTML = `<div style="color:white; display:flex; align-items:center; justify-content:center; height:100%;">Trailer not available.</div>`;
  }
});
