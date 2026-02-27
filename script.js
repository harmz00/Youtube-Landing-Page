const movieContainer = document.getElementById('movies-div');

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NmViZWZmNGYyNWQzMDFhZGRiM2Q2Y2I5YjI0NzQ4NCIsIm5iZiI6MTc3MTc3OTE1Ni44MTEsInN1YiI6IjY5OWIzNDU0NDQ4ZDAwOGU4NmZjMjdjOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Q8sJorX2qmlmtgpHqcSHR6qnmrGkuq0DcWdq93zXNnE'
  }
};

fetch('https://api.themoviedb.org/3/trending/movie/day?language=en-US', options)
  .then(res => res.json())
  .then(data => {
    data.results.forEach(movie => {
        const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

        const movieCard = `
            <div style="margin-bottom: 20px;" class="each-movie-card">
              <div class="image-tile">
                  <img src="${posterUrl}" alt="${movie.title}" style="width: 350px; height: 200px; border-radius: 10px;">
                  <span>02:24:30</span>
              </div>  

              <div class="image-title">

                <div class="avatar-title">

                  <img src="/Image/pp4.jpg" alt="" style="width: 34px; height: 34px; border-radius: 100px;">
                    
                  <div class="title-info">
                    <p>${movie.title.toUpperCase()}</p>
                    <p>${movie.original_title}</p>
                    <p><span>${Math.ceil(movie.popularity)}k views</span> <span class="dot">•</span> <span>${movie.release_date}</span><p>
                  </div>
                </div>
                <div class="option-div">
                  <i class="fa-solid fa-ellipsis-vertical"></i>
                </div>
          
              </div>
            </div>`
            movieContainer.innerHTML += movieCard;
    });
})
  .catch(err => console.error(err));


