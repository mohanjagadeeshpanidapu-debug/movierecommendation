const movies = {
  Happy: [
    {
      name: "3 Idiots",
      genre: "Comedy / Drama",
      rating: "8.4",
      poster: "https://m.media-amazon.com/images/M/MV5BNzc4ZWQ3NmYtODE0Ny00YTQ4LTlkZWItNTBkMGQ0MmUwMmJlXkEyXkFqcGc@._V1_.jpg"
      description: "A fun and inspiring movie about friendship, education, and following your passion."
    },
    {
      name: "Zindagi Na Milegi Dobara",
      genre: "Adventure / Drama",
      rating: "8.2",
      description: "A feel-good travel movie about friendship and enjoying life."
    },
    {
      name: "The Intern",
      genre: "Comedy / Drama",
      rating: "8.8",
      description: "A light and positive movie with a warm story."
    },
    {
      name: "Jathi Ratnalu",
      genre: "Comedy",
      rating: "7.2",
      language: "Telugu",
      description: "A fun Telugu comedy movie with silly humor and light entertainment."
    },
    {
      name: "F2: Fun and Frustration",
      genre: "Comedy / Family",
      rating: "6.1",
      language: "Telugu",
      description: "A family comedy movie with funny situations and energetic performances."
    },
    {
     name: "Race Gurram",
     genre: "Comedy / Action",
     rating: "7.3",
     language: "Telugu",
     actor: "Allu Arjun",
     description: "A fun Allu Arjun entertainer with comedy, action, and energetic scenes."
    },
    {
     name: "Adhurs",
     genre: "Comedy / Action",
     rating: "7.0",
     language: "Telugu",
     actor: "NTR",
     description: "A comedy-action NTR movie with funny scenes and double-role entertainment."
    }
  ],

  Sad: [
    {
      name: "The Pursuit of Happyness",
      genre: "Biography / Drama",
      rating: "8.3",
      poster: "https://m.media-amazon.com/images/M/MV5BMjE5Mzk5OTc0NF5BMl5BanBnXkFtZTcwNjQ2MDM2NQ@@._V1_.jpg"
      description: "An emotional and motivating story about struggle and success."
    },
    {
      name: "Taare Zameen Par",
      genre: "Drama",
      rating: "8.2",
      description: "A touching movie about understanding children and their creativity."
    },
    {
      name: "Inside Out",
      genre: "Animation / Family",
      rating: "8.6",
      description: "A beautiful movie about emotions and growing up."
    },
    {
      name: "Mahanati",
      genre: "Biography / Drama",
      rating: "8.4",
      language: "Telugu",
      description: "An emotional biography drama based on the life of actress Savitri."
    },
    {
      name: "Sita Ramam",
      genre: "Romance / Drama",
      rating: "8.5",
      language: "Telugu",
      description: "A beautiful emotional love story with strong drama and music."
    },
    {
     name: "Vedam",
     genre: "Drama",
     rating: "8.1",
     language: "Telugu",
     actor: "Allu Arjun",
     description: "An emotional Allu Arjun drama with multiple stories and strong human emotions."
    },
    {
     name: "Aravinda Sametha Veera Raghava",
     genre: "Action / Drama",
     rating: "7.3",
     language: "Telugu",
     actor: "NTR",
     description: "An emotional NTR action drama about violence, family, and change."
    }
  ],

  Romantic: [
    {
      name: "Yeh Jawaani Hai Deewani",
      genre: "Romance / Drama",
      rating: "8.4",
      poster: "https://m.media-amazon.com/images/M/MV5BZjY3M2M1ODItNzZjMS00MzM2LWI4ZGYtYzMzYjMyOTIyN2Q1XkEyXkFqcGc@._V1_.jpg"
      description: "A romantic and fun movie about love, friendship, and dreams."
    },
    {
      name: "La La Land",
      genre: "Musical / Romance",
      rating: "8.4",
      description: "A stylish romantic movie about love and ambition."
    },
    {
      name: "Jab We Met",
      genre: "Romance / Comedy",
      rating: "8.1",
      description: "A cheerful romantic comedy with memorable characters."
    },
    {
      name: "Tholi Prema",
      genre: "Romance / Drama",
      rating: "7.2",
      language: "Telugu",
      description: "A Telugu romantic drama about love, distance, and second chances."
    },
    {
      name: "Geetha Govindam",
      genre: "Romance / Comedy",
      rating: "7.7",
      language: "Telugu",
      description: "A cheerful romantic comedy with sweet moments and entertaining scenes."
    },
    {
     name: "Ala Vaikunthapurramuloo",
     genre: "Family / Romance",
     rating: "7.3",
     language: "Telugu",
     actor: "Allu Arjun",
     description: "A stylish Allu Arjun family entertainer with romance, comedy, music, and drama."
    },
    {
     name: "Brindavanam",
     genre: "Romance / Family",
     rating: "7.1",
     language: "Telugu",
     actor: "NTR",
     description: "An NTR romantic family drama with emotions, comedy, and relationships."
    }
  ],

  Thriller: [
    {
      name: "Drishyam",
      genre: "Crime / Thriller",
      rating: "8.9",
      description: "A smart suspense movie with a gripping story."
    },
    {
      name: "Knives Out",
      genre: "Mystery / Thriller",
      rating: "8.4",
      description: "A clever mystery movie with twists and humor."
    },
    {
      name: "Inception",
      genre: "Sci-Fi / Thriller",
      rating: "8.4",
      description: "A mind-bending thriller about dreams within dreams."
    },
    {
      name: "Evaru",
      genre: "Crime / Thriller",
      rating: "8.1",
      language: "Telugu",
      description: "A suspenseful Telugu thriller with twists and a gripping investigation."
    },
    {
      name: "Goodachari",
      genre: "Spy / Thriller",
      rating: "7.8",
      language: "Telugu",
      description: "A stylish Telugu spy thriller with action, mystery, and strong pacing."
    },
    {
     name: "Nannaku Prematho",
     genre: "Action / Thriller",
     rating: "7.5",
     language: "Telugu",
     actor: "NTR",
     description: "A stylish NTR thriller about intelligence, revenge, and emotional family drama."
    },
    {
     name: "Arya 2",
     genre: "Romance / Thriller",
     rating: "7.4",
     language: "Telugu",
     actor: "Allu Arjun",
     description: "An Allu Arjun movie with romance, friendship, obsession, and drama."
    }
  ],

  Motivated: [
    {
      name: "Chhichhore",
      genre: "Comedy / Drama",
      rating: "8.4",
      description: "A motivational movie about friendship, failure, and life."
    },
    {
      name: "Dangal",
      genre: "Sports / Drama",
      rating: "8.0",
      description: "An inspiring sports movie about hard work and determination."
    },
    {
      name: "Rocky",
      genre: "Sports / Drama",
      rating: "8.4",s
      description: "A classic motivational movie about discipline and courage."
    },
    {
      name: "Jersey",
      genre: "Sports / Drama",
      rating: "8.5",
      language: "Telugu",
      description: "An emotional sports drama about dreams, family, and never giving up."
    },
    {
      name: "Maharshi",
      genre: "Drama / Social",
      rating: "7.2",
      language: "Telugu",
      description: "A motivational drama about success, friendship, and giving back to society."
    },
    {
      name: "RRR",
      genre: "Action / Drama",
      rating: "7.8",
      language: "Telugu",
      actor: "NTR",
      description: "A high-energy action drama starring NTR and Ram Charan, filled with friendship, courage, and powerful moments."
    },
    {
     name: "Janatha Garage",
     genre: "Action / Drama",
     rating: "7.2",
     language: "Telugu",
     actor: "NTR",
     description: "An NTR movie about responsibility, justice, and helping people through action."
    },
    {
     name: "Sarrainodu",
     genre: "Action / Drama",
     rating: "6.6",
     language: "Telugu",
     actor: "Allu Arjun",
    description: "An Allu Arjun action entertainer with mass scenes, energy, and style."
   }
  ]
};

const buttons = document.querySelectorAll(".mood-buttons button");
const movieList = document.getElementById("movie-list");
const searchInput = document.getElementById("search-input");
const watchlistDiv = document.getElementById("watchlist");
const ratingFilter = document.getElementById("rating-filter");
const languageFilter = document.getElementById("language-filter");

let currentMood = "";
let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

buttons.forEach(function(button) {
  button.addEventListener("click", function() {
    currentMood = button.textContent;
    showMovies(currentMood);
  });
});

searchInput.addEventListener("input", function() {
  if (currentMood === "") {
    movieList.innerHTML = "<p>Please select a mood first.</p>";
    return;
  }

  showMovies(currentMood);
});
ratingFilter.addEventListener("change", function() {
  if (currentMood === "") {
    movieList.innerHTML = "<p>Please select a mood first.</p>";
    return;
  }

  showMovies(currentMood);
});

languageFilter.addEventListener("change", function() {
  if (currentMood === "") {
    movieList.innerHTML = "<p>Please select a mood first.</p>";
    return;
  }

  showMovies(currentMood);
});

function showMovies(mood) {
  const searchText = searchInput.value.toLowerCase();
  const minimumRating = Number(ratingFilter.value);
  const selectedLanguage = languageFilter.value;
 movieList.innerHTML = "";

  const filteredMovies = movies[mood].filter(function(movie) {
  const matchesSearch =
    movie.name.toLowerCase().includes(searchText) ||
    movie.genre.toLowerCase().includes(searchText) ||
    (movie.language && movie.language.toLowerCase().includes(searchText)) ||
    (movie.actor && movie.actor.toLowerCase().includes(searchText));

  const matchesRating = Number(movie.rating) >= minimumRating;

  const movieLanguage = movie.language || "Hindi / English";
  const matchesLanguage =
    selectedLanguage === "All" || movieLanguage.includes(selectedLanguage);

  return matchesSearch && matchesRating && matchesLanguage;
});

  if (filteredMovies.length === 0) {
    movieList.innerHTML = "<p>No movies found.</p>";
    return;
  }

  filteredMovies.forEach(function(movie) {
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    const isSaved = watchlist.includes(movie.name);

    const posterImage = movie.poster
  ? `<img src="${movie.poster}" alt="${movie.name} poster" class="poster">`
  : `<div class="poster placeholder">No Image</div>`;

movieCard.innerHTML = `
  ${posterImage}
  <h3>${movie.name}</h3>
  <p><strong>Genre:</strong> ${movie.genre}</p>
  <p><strong>Language:</strong> ${movie.language || "Hindi / English"}</p>
  <span class="rating">⭐ ${movie.rating}/10</span>
  <p>${movie.description}</p>
  <button class="save-btn" onclick="saveToWatchlist('${movie.name}')">
    ${isSaved ? "Saved" : "Save to Watchlist"}
  </button>
`;

    movieList.appendChild(movieCard);
  });
}

function saveToWatchlist(movieName) {
  if (!watchlist.includes(movieName)) {
    watchlist.push(movieName);
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }

  showMovies(currentMood);
  showWatchlist();
}

function showWatchlist() {
  watchlistDiv.innerHTML = "";

  if (watchlist.length === 0) {
    watchlistDiv.innerHTML = "<p>No movies saved yet.</p>";
    return;
  }

  watchlist.forEach(function(movieName) {
    const item = document.createElement("div");
    item.classList.add("watchlist-item");

    item.innerHTML = `
      <span>${movieName}</span>
      <button class="remove-btn" onclick="removeFromWatchlist('${movieName}')">
        Remove
      </button>
    `;

    watchlistDiv.appendChild(item);
  });
}

showWatchlist();

function removeFromWatchlist(movieName) {
  watchlist = watchlist.filter(function(movie) {
    return movie !== movieName;
  });

  localStorage.setItem("watchlist", JSON.stringify(watchlist));
  showWatchlist();

  if (currentMood !== "") {
    showMovies(currentMood);
  }
}
const darkModeBtn = document.getElementById("dark-mode-btn");

darkModeBtn.addEventListener("click", function() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    darkModeBtn.textContent = "Light Mode";
  } else {
    darkModeBtn.textContent = "Dark Mode";
  }
});
const darkModeBtn = document.getElementById("dark-mode-btn");

darkModeBtn.addEventListener("click", function() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    darkModeBtn.textContent = "Light Mode";
  } else {
    darkModeBtn.textContent = "Dark Mode";
  }
});