const API_KEY = "bf82c489"; // reemplaza con tu API key de OMDb
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=marvel`;
//const API_URL = `http://www.omdbapi.com/?i=tt3896198&apikey=${API_KEY}`;
const moviesContainer = document.getElementById("movies-container");

async function getMovies() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    console.log(data);
    if (data.Response === "True") {
      renderMovies(data.Search);
    } else {
      moviesContainer.innerHTML = `<p>No se encontraron películas.</p>`;
    }
  } catch (error) {
    console.error("Error al obtener películas:", error);
  }
}

function renderMovies(movies) {
  moviesContainer.innerHTML = "";
  movies.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}" alt="${movie.Title}">
      <div class="card-body">
        <h3>${movie.Title}</h3>
        <p>Año: ${movie.Year}</p>
        <p>Tipo: ${movie.Type}</p>
      </div>
    `;

    moviesContainer.appendChild(card);
  });
}

getMovies();
