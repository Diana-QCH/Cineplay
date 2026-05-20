const loginView = document.getElementById("loginView");
const appView = document.getElementById("appView");
const loginTitle = document.getElementById("loginTitle");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const registerForm = document.getElementById("registerForm");
const registerError = document.getElementById("registerError");
const openLoginModal = document.getElementById("openLoginModal");
const closeLoginModal = document.getElementById("closeLoginModal");
const loginModal = document.getElementById("loginModal");
const openRegisterModal = document.getElementById("openRegisterModal");
const closeRegisterModal = document.getElementById("closeRegisterModal");
const registerModal = document.getElementById("registerModal");
const logoutButton = document.getElementById("logoutButton");
const trailerModal = document.getElementById("trailerModal");
const closeModal = document.getElementById("closeModal");
const videoFrame = document.getElementById("videoFrame");
const modalTitle = document.getElementById("modalTitle");
const favoriteButton = document.getElementById("favoriteButton");
const hero = document.getElementById("hero");
const heroTitle = document.getElementById("heroTitle");
const heroDescription = document.getElementById("heroDescription");
const heroPlay = document.getElementById("heroPlay");
const currentUser = document.getElementById("currentUser");
const movieForm = document.getElementById("movieForm");
const movieMessage = document.getElementById("movieMessage");
const openAddModal = document.getElementById("openAddModal");
const addMovieModal = document.getElementById("addMovieModal");
const closeAddModal = document.getElementById("closeAddModal");

const defaultUsers = [
  { username: "admin", password: "1234", name: "Administrador" },
  { username: "maria", password: "cine2026", name: "Maria" },
  { username: "juan", password: "trailers", name: "Juan" }
];
const defaultMovies = [

  {
    title: "Dune: Part Two",
    description: "Una guerra por el destino de Arrakis y del universo.",
    category: "popular",
    videoId: "U2Qp5pL3ovA"
  },
  {
    title: "Inside Out 2",
    description: "Riley crece y nuevas emociones toman el control.",
    category: "popular",
    videoId: "LEjhY15eCx0"
  },
  {
    title: "Godzilla x Kong",
    description: "Dos titanes se unen contra una amenaza colosal.",
    category: "popular",
    videoId: "lV1OOlGwExM"
  },
  {
    title: "Deadpool & Wolverine",
    description: "Dos antiheroes chocan en una aventura multiversal.",
    category: "action",
    videoId: "73_1biulkYk"
  },
  {
    title: "Furiosa",
    description: "El origen de una guerrera en un mundo sin piedad.",
    category: "action",
    videoId: "FVswuip0-co"
  },
  {
    title: "The Fall Guy",
    description: "Accion, cine dentro del cine y una mision imposible.",
    category: "action",
    videoId: "EySdVK0NK1Y"
  },
  {
    title: "Oppenheimer",
    description: "El cientifico detras de una decision que cambio la historia.",
    category: "drama",
    videoId: "uYPbbksJxIg"
  },
  {
    title: "Joker: Folie a Deux",
    description: "Musica, caos y una relacion que enciende Gotham.",
    category: "drama",
    videoId: "_OKAwz2MsJs"
  },
  {
    title: "A Quiet Place: Day One",
    description: "El silencio se vuelve supervivencia desde el primer dia.",
    category: "drama",
    videoId: "YPY7J-flzE8"
    },
  {
    title: "The Conjuring",
    description: "Una familia descubre que su nuevo hogar esconde una presencia aterradora.",
    category: "horror",
    videoId: "k10ETZ41q5o"
  },
  {
    title: "M3GAN",
    description: "Una muneca con inteligencia artificial protege a una nina con consecuencias inesperadas.",
    category: "horror",
    videoId: "BRb4U99OU80"
  },
  {
    title: "It",
    description: "Un grupo de amigos enfrenta sus peores miedos cuando una amenaza regresa a su pueblo.",
    category: "horror",
    videoId: "xKJmEC5ieOk"
  },
  {
    title: "Barbie",
    description: "Barbie viaja al mundo real y descubre que ser perfecta no es tan simple como parecia.",
    category: "comedy",
    videoId: "pBk4NYhWNMM"
  },
  {
    title: "Free Guy",
    description: "Un personaje de videojuego descubre que puede cambiar su mundo con mucho humor y accion.",
    category: "comedy",
    videoId: "X2m-08cOAbc"
  },
  {
    title: "The Super Mario Bros. Movie",
    description: "Mario y Luigi entran en un mundo lleno de aventuras, personajes coloridos y comedia.",
    category: "comedy",
    videoId: "TnGl01FkMMo"
  }
];
let movies = loadMovies();
let registeredUsers = loadUsers();
let favoriteVideoIds = new Set(loadFavoriteVideoIds());
let activeUser = null;
let featuredMovieIndex = 0;
let heroInterval = null;
let currentTrailerMovie = null;
function loadUsers() {
  const savedUsers = localStorage.getItem("cineplayRegisteredUsers");

  if (!savedUsers) {
    return [];
  }

  try {
    const parsedUsers = JSON.parse(savedUsers);
    return Array.isArray(parsedUsers) ? parsedUsers : [];
  } catch {
    return [];
  }
}

function saveUsers() {
  localStorage.setItem("cineplayRegisteredUsers", JSON.stringify(registeredUsers));
}

function getAllUsers() {
  return [...defaultUsers, ...registeredUsers];
}

function loadMovies() {
  const savedMovies = localStorage.getItem("cineplayMovies");

  if (!savedMovies) {
    return [...defaultMovies];
  }

  try {
    const parsedMovies = JSON.parse(savedMovies);
   if (!Array.isArray(parsedMovies)) {
      return [...defaultMovies];
    }

    const savedVideoIds = new Set(parsedMovies.map((movie) => movie.videoId));
    const missingDefaultMovies = defaultMovies.filter((movie) => !savedVideoIds.has(movie.videoId));
    const mergedMovies = [...parsedMovies, ...missingDefaultMovies];
    localStorage.setItem("cineplayMovies", JSON.stringify(mergedMovies));
    return mergedMovies;
  } catch {
    return [...defaultMovies];
  }
}

function saveMovies() {
  localStorage.setItem("cineplayMovies", JSON.stringify(movies));
}

function loadFavoriteVideoIds() {
  const savedFavorites = localStorage.getItem("cineplayFavoriteVideoIds");

  if (!savedFavorites) {
    return [];
  }

  try {
    const parsedFavorites = JSON.parse(savedFavorites);
    return Array.isArray(parsedFavorites) ? parsedFavorites : [];
  } catch {
    return [];
  }
}

function saveFavoriteVideoIds() {
  localStorage.setItem("cineplayFavoriteVideoIds", JSON.stringify([...favoriteVideoIds]));
}

function thumbnailUrl(videoId) {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}
function findUser(username, password) {
  return getAllUsers().find((user) => user.username === username && user.password === password);
}

function usernameExists(username) {
  return getAllUsers().some((user) => user.username.toLowerCase() === username.toLowerCase());

}
function extractVideoId(value) {
  const cleanValue = value.trim();

  if (/^[a-zA-Z0-9_-]{11}$/.test(cleanValue)) {
    return cleanValue;
  }

  try {
    const url = new URL(cleanValue);

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.split("/").filter(Boolean)[0] || "";
    }

    if (url.hostname.includes("youtube.com")) {
      if (url.searchParams.get("v")) {
        return url.searchParams.get("v");
      }

      const parts = url.pathname.split("/").filter(Boolean);
      const embedIndex = parts.findIndex((part) => part === "embed" || part === "shorts");
      return embedIndex >= 0 ? parts[embedIndex + 1] || "" : "";
    }
  } catch {
    return "";
  }

  return "";
}

function isFavorite(movie) {
  return movie.category === "favorite" || favoriteVideoIds.has(movie.videoId);
}

function updateFavoriteButton() {
  if (!currentTrailerMovie) {
    return;
  }

  const favorite = isFavorite(currentTrailerMovie);
  favoriteButton.textContent = favorite ? "Quitar de favoritos" : "Agregar a favoritos";
  favoriteButton.classList.toggle("is-favorite", favorite);
}

function openTrailer(movie) {
  currentTrailerMovie = movie;
  modalTitle.textContent = movie.title;
  videoFrame.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${movie.videoId}?autoplay=1&rel=0"
      title="Trailer de ${movie.title}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen>
    </iframe>
  `;
  updateFavoriteButton();
  trailerModal.classList.remove("hidden");
}
function getCategoryLabel(category) {
  const labels = {
    popular: "Popular",
    action: "Accion",
   drama: "Drama y misterio",
    horror: "Terror",
    comedy: "Comedia",
    favorite: "Favorito"
  };

  return labels[category] || "Trailer";
}
function closeTrailer() {
  trailerModal.classList.add("hidden");
  videoFrame.innerHTML = "";
  currentTrailerMovie = null;
}
function openAddMovieForm() {
  movieMessage.textContent = "";
  movieMessage.classList.remove("error");
  addMovieModal.classList.remove("hidden");
  document.getElementById("movieTitle").focus();
}

function closeAddMovieForm() {
  addMovieModal.classList.add("hidden");
}
function openAuthModal(modal, firstInputId) {
  loginError.textContent = "";
  registerError.textContent = "";
  modal.classList.remove("hidden");
  document.getElementById(firstInputId).focus();
}

function closeAuthModals() {
  loginModal.classList.add("hidden");
  registerModal.classList.add("hidden");
}
function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";
  card.classList.toggle("is-favorite-card", isFavorite(movie));
  const needsSynopsisToggle = movie.description.length > 105;
  card.innerHTML = `
    <div class="poster-wrap">
      <img src="${thumbnailUrl(movie.videoId)}" alt="Imagen de ${movie.title}">
      <span class="movie-badge">${getCategoryLabel(movie.category)}</span>
    </div>
    <div class="movie-info">
      <h3>${movie.title}</h3>
      <div class="synopsis-box">
        <p>${movie.description}</p>
        ${needsSynopsisToggle ? '<button class="synopsis-toggle" type="button">Leer mas</button>' : ""}
      </div>
      <button type="button">Ver trailer</button>
    </div>
  `;

  const trailerButton = card.querySelector(".movie-info > button");
  const synopsisToggle = card.querySelector(".synopsis-toggle");

  trailerButton.addEventListener("click", () => openTrailer(movie));
  card.querySelector("img").addEventListener("click", () => openTrailer(movie));
  if (synopsisToggle) {
    synopsisToggle.addEventListener("click", () => {
      const isOpen = card.classList.toggle("synopsis-open");
      synopsisToggle.textContent = isOpen ? "Leer menos" : "Leer mas";
    });
  }
  return card;
}

document.querySelectorAll(".brand").forEach((brand) => {
  brand.addEventListener("click", () => {
    if (!appView.classList.contains("hidden")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
});
function updateFeaturedMovie(index) {
  if (!movies.length) {
    return;
  }

  featuredMovieIndex = index % movies.length;
  const movie = movies[featuredMovieIndex];
  hero.classList.remove("hero-changing");
  void hero.offsetWidth;
  hero.classList.add("hero-changing");
  hero.style.setProperty("--hero-image", `url("${thumbnailUrl(movie.videoId)}")`);
  heroTitle.textContent = movie.title;
  heroDescription.textContent = movie.description;
}

function startHeroRotation() {
  clearInterval(heroInterval);
  updateFeaturedMovie(featuredMovieIndex);
  heroInterval = setInterval(() => {
    updateFeaturedMovie(featuredMovieIndex + 1);
  }, 6500);
}
function renderMovies() {
  const containers = {
    popular: document.getElementById("popularMovies"),
    action: document.getElementById("actionMovies"),
    drama: document.getElementById("dramaMovies"),
    horror: document.getElementById("horrorMovies"),
    comedy: document.getElementById("comedyMovies"),
    favorite: document.getElementById("favoriteMovies")
  };

  Object.values(containers).forEach((container) => {
    container.innerHTML = "";
  });

  movies.forEach((movie) => {
   if (movie.category !== "favorite" && containers[movie.category]) {
      containers[movie.category].appendChild(createMovieCard(movie));
    }
  });
  const favoriteMovies = movies.filter((movie, index, list) => {
    const firstIndex = list.findIndex((item) => item.videoId === movie.videoId);
    return firstIndex === index && isFavorite(movie);
  });

  favoriteMovies.forEach((movie) => {
    containers.favorite.appendChild(createMovieCard(movie));
  });
}

function showApp(user) {
  activeUser = user;
  loginView.classList.add("hidden");
  appView.classList.remove("hidden");
  currentUser.textContent = user ? `Hola, ${user.name}` : "";
  renderMovies();
  startHeroRotation();
}

function showLogin() {
    activeUser = null;
  appView.classList.add("hidden");
  loginView.classList.remove("hidden");
  currentUser.textContent = "";
  clearInterval(heroInterval);
  closeTrailer();
  closeAddMovieForm();
  closeAuthModals();
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(loginForm);
  const username = String(formData.get("username")).trim();
  const password = String(formData.get("password")).trim();
  const user = findUser(username, password);

 if (user) {
    localStorage.setItem("cineplayUser", user.username);

    loginError.textContent = "";
    loginForm.reset();
    closeAuthModals();

   showApp(user);
    return;
  }

  loginError.textContent = "Usuario o contrasena incorrectos.";
});
registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(registerForm);
  const name = String(formData.get("name")).trim();
  const username = String(formData.get("username")).trim();
  const password = String(formData.get("password")).trim();
  const confirmPassword = String(formData.get("confirmPassword")).trim();
  if (!name || !username || !password) {
    registerError.textContent = "Completa todos los campos.";
    return;
  }
  if (usernameExists(username)) {
    registerError.textContent = "Ese usuario ya existe. Elige otro.";
    return;
  }

  if (password !== confirmPassword) {
    registerError.textContent = "Las contrasenas no coinciden.";
    return;
  }

  const newUser = { username, password, name };
  registeredUsers.push(newUser);
  saveUsers();
  localStorage.setItem("cineplayUser", newUser.username);
  registerForm.reset();
  registerError.textContent = "";
  closeAuthModals();
  showApp(newUser);
});

openLoginModal.addEventListener("click", () => openAuthModal(loginModal, "username"));
closeLoginModal.addEventListener("click", closeAuthModals);
loginModal.addEventListener("click", (event) => {
  if (event.target === loginModal) {
    closeAuthModals();
  }
});

openRegisterModal.addEventListener("click", () => openAuthModal(registerModal, "registerName"));
closeRegisterModal.addEventListener("click", closeAuthModals);
registerModal.addEventListener("click", (event) => {
  if (event.target === registerModal) {
    closeAuthModals();
  }
});


logoutButton.addEventListener("click", () => {
 localStorage.removeItem("cineplayUser");
  showLogin();
});
movieForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(movieForm);
  const videoId = extractVideoId(String(formData.get("trailer")));

  if (!videoId) {
    movieMessage.textContent = "Ingresa un enlace valido de YouTube o un ID de 11 caracteres.";
    movieMessage.classList.add("error");
    return;
  }

  const newMovie = {
    title: String(formData.get("title")).trim(),
    description: String(formData.get("description")).trim(),
    category: String(formData.get("category")),
    videoId
  };

  movies.unshift(newMovie);
  featuredMovieIndex = 0;
  saveMovies();
  renderMovies();
  updateFeaturedMovie(0);
  movieForm.reset();
  movieMessage.textContent = "Pelicula agregada correctamente.";
  movieMessage.classList.remove("error");
});
openAddModal.addEventListener("click", openAddMovieForm);
closeAddModal.addEventListener("click", closeAddMovieForm);
addMovieModal.addEventListener("click", (event) => {
  if (event.target === addMovieModal) {
    closeAddMovieForm();
  }
});
closeModal.addEventListener("click", closeTrailer);
trailerModal.addEventListener("click", (event) => {
  if (event.target === trailerModal) {
    closeTrailer();
  }
});

favoriteButton.addEventListener("click", () => {
  if (!currentTrailerMovie) {
    return;
  }

  if (isFavorite(currentTrailerMovie)) {
    favoriteVideoIds.delete(currentTrailerMovie.videoId);
    if (currentTrailerMovie.category === "favorite") {
      currentTrailerMovie.category = "popular";
      saveMovies();
    }
  } else {
    favoriteVideoIds.add(currentTrailerMovie.videoId);
  }

  saveFavoriteVideoIds();
  updateFavoriteButton();
  renderMovies();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeTrailer();
    closeAddMovieForm();
    closeAuthModals();

  }
});

heroPlay.addEventListener("click", () => openTrailer(movies[featuredMovieIndex]));
hero.addEventListener("dblclick", () => openTrailer(movies[featuredMovieIndex]));
updateFeaturedMovie(0);
const savedUsername = localStorage.getItem("cineplayUser");
const savedUser = getAllUsers().find((user) => user.username === savedUsername);

if (savedUser) {
  showApp(savedUser);

}