const API_KEY = "e93022f0";

const toggleBtn = document.getElementById("toggleMode");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  toggleBtn.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
});

async function searchMovies() {
  const query = document.getElementById("searchInput").value;

  const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`);
  const data = await res.json();

  const moviesDiv = document.getElementById("movies");
  moviesDiv.innerHTML = "";

  data.Search.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${movie.Poster}" />
      <h3>${movie.Title}</h3>
      <p>${movie.Year}</p>
    `;

    card.addEventListener("click", () => openModal(movie.imdbID));

    moviesDiv.appendChild(card);
  });
}

const modal = document.getElementById("modal");
const modalDetails = document.getElementById("modalDetails");
const closeModal = document.getElementById("closeModal");

closeModal.onclick = () => modal.classList.add("hidden");

async function openModal(id) {
  const res = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`);
  const movie = await res.json();

  modalDetails.innerHTML = `
    <h2>${movie.Title}</h2>
    <img src="${movie.Poster}" style="width:100%">
    <p><b>Year:</b> ${movie.Year}</p>
    <p><b>Genre:</b> ${movie.Genre}</p>
    <p><b>Plot:</b> ${movie.Plot}</p>
  `;

  modal.classList.remove("hidden");
}
