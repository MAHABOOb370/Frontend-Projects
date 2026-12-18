
// Movie Data
const movies = [
    {
        id: 1,
        name: "Avengers: Endgame",
        genre: "Action",
        year: 2019,
        rating: 8.4,
        image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
    },
    {
        id: 2,
        name: "Spider-Man: No Way Home",
        genre: "Action",
        year: 2021,
        rating: 8.2,
        image: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg"
    },
    {
        id: 3,
        name: "Interstellar",
        genre: "Sci-Fi",
        year: 2014,
        rating: 8.7,
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
        id: 4,
        name: "The Dark Knight",
        genre: "Action",
        year: 2008,
        rating: 9.0,
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
    },
    {
        id: 5,
        name: "Inception",
        genre: "Sci-Fi",
        year: 2010,
        rating: 8.8,
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
    },
    {
        id: 6,
        name: "Joker",
        genre: "Drama",
        year: 2019,
        rating: 8.4,
        image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
    },
    {
        id: 7,
        name: "Avatar",
        genre: "Adventure",
        year: 2009,
        rating: 7.9,
        image: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg"
    },
    {
        id: 8,
        name: "Jurassic World",
        genre: "Adventure",
        year: 2015,
        rating: 7.0,
        image: "https://image.tmdb.org/t/p/w500/A0LZHXUzo5C60Oahvt7VxvwuzHw.jpg"
    },
    {
        id: 9,
        name: "The Batman",
        genre: "Thriller",
        year: 2022,
        rating: 7.8,
        image: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg"
    },
    {
        id: 10,
        name: "Doctor Strange",
        genre: "Adventure",
        year: 2016,
        rating: 7.5,
        image: "https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg"
    }
];

// HTML Elements
const movieContainer = document.getElementById("movieContainer");
const myListContainer = document.getElementById("myListContainer");
const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const watchBtn = document.getElementById("watchBtn");
const heroListBtn = document.getElementById("heroListBtn");

// Load My List from Local Storage
let myList = JSON.parse(localStorage.getItem("myMovies")) || [];

// Display Movies
function displayMovies(movieArray) {

    movieContainer.innerHTML = "";

    if (movieArray.length === 0) {
        movieContainer.innerHTML =
            `<p class="empty-message">No movies found.</p>`;
        return;
    }

    movieArray.forEach(movie => {

        const card = document.createElement("div");

        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.image}" alt="${movie.name}">

            <div class="movie-info">
                <h3>${movie.name}</h3>

                <p>${movie.genre} | ${movie.year} | ⭐ ${movie.rating}</p>

                <div class="movie-actions">
                    <button class="add-btn" onclick="addToMyList(${movie.id})">
                        + My List
                    </button>
                </div>
            </div>
        `;

        movieContainer.appendChild(card);
    });
}

// Display My List
function displayMyList() {

    myListContainer.innerHTML = "";

    if (myList.length === 0) {
        myListContainer.innerHTML =
            `<p class="empty-message">Your list is empty.</p>`;
        return;
    }

    myList.forEach(movie => {

        const card = document.createElement("div");

        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.image}" alt="${movie.name}">

            <div class="movie-info">
                <h3>${movie.name}</h3>

                <p>${movie.genre} | ${movie.year} | ⭐ ${movie.rating}</p>

                <div class="movie-actions">
                    <button class="remove-btn" onclick="removeFromMyList(${movie.id})">
                        Remove
                    </button>
                </div>
            </div>
        `;

        myListContainer.appendChild(card);
    });
}

// Add Movie to My List
function addToMyList(movieId) {

    const movie = movies.find(item => item.id === movieId);

    const alreadyExists = myList.some(item => item.id === movieId);

    if (alreadyExists) {
        alert("Movie already exists in My List!");
        return;
    }

    myList.push(movie);

    saveMyList();

    displayMyList();

    alert("Movie added to My List!");
}

// Remove Movie
function removeFromMyList(movieId) {

    myList = myList.filter(movie => movie.id !== movieId);

    saveMyList();

    displayMyList();
}

// Save to Local Storage
function saveMyList() {

    localStorage.setItem("myMovies", JSON.stringify(myList));
}

// Search Movies
searchInput.addEventListener("input", function () {

    const searchText = this.value.toLowerCase();

    const filteredMovies = movies.filter(movie =>
        movie.name.toLowerCase().includes(searchText)
    );

    displayMovies(filteredMovies);
});

// Filter by Genre
genreFilter.addEventListener("change", function () {

    const selectedGenre = this.value;

    const filteredMovies = selectedGenre === "All"
        ? movies
        : movies.filter(movie => movie.genre === selectedGenre);

    displayMovies(filteredMovies);
});

// Watch Button
watchBtn.addEventListener("click", function () {
    alert("Welcome to MovieFlix! This is a demo website.");
});

// Add Featured Movie to My List
heroListBtn.addEventListener("click", function () {
    addToMyList(1);
});

// Initial Display
displayMovies(movies);
displayMyList();
