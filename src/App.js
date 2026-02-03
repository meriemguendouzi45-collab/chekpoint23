import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import MovieList from "./MovieList";
import Filter from "./Filter";
import AddMovie from "./AddMovie";
import MovieDescription from "./MovieDescription";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "The Matrix",
      description: "Réalité, illusion, liberté.",
      posterURL:
        "https://i5.walmartimages.com/seo/The-Matrix-Movie-Poster-Regular-Style-Size-24-X-36_5003a7b8-81c5-4803-beee-df5417f06bbe.1f75ffb05ff4e640f976691214312d6a.jpeg",
      rating: 5,
      trailer: "https://www.youtube.com/embed/SR-2NoKL5UE",
    },
    {
      id: 2,
      title: "Interstellar",
      description: "Space adventure",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BZGYzMGY0ZjctNDY3ZC00MDEzLTgzN2YtYWM1OTQyOTI1NDMxXkEyXkFqcGc@._V1_.jpg",
      rating: 4,
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
    },
    {
      id: 3,
      title: "Spider-Man: No Way Home",
      description: "Peter Parker faces new challenges.",
      posterURL:
        "https://i.ebayimg.com/images/g/ps0AAOSwUvVhyUBx/s-l1200.png",
      rating: 5,
      trailer: "https://www.youtube.com/embed/UVFL8tME9fU",
    },
    {
      id: 4,
      title: "The Batman",
      description: "Batman fights crime in Gotham City.",
      posterURL:
        "https://m.media-amazon.com/images/M/MV5BMmU5NGJlMzAtMGNmOC00YjJjLTgyMzUtNjAyYmE4Njg5YWMyXkEyXkFqcGc@._V1_.jpg",
      rating: 4,
      trailer: "https://www.youtube.com/embed/bA24GlsL6mM",
    },
    {
      id: 5,
      title: "Home Alone",
      description: "Kevin defends his house from burglars.",
      posterURL:
        "https://lumiere-a.akamaihd.net/v1/images/homealone2_7706aa6d.jpeg?region=0%2C0%2C584%2C876",
      rating: 5,
      trailer: "https://www.youtube.com/embed/bCsjwDk0sXw",
    },
    {
      id: 6,
      title: "Mr Bean's Holiday",
      description: "Mr Bean goes on a funny vacation.",
      posterURL:
        "https://occ-0-2062-299.1.nflxso.net/dnm/api/v6/WNk1mr9x_Cd_2itp6pUM7-lXMJg/AAAABfg-koWW03PUx1tiLFCpnfxaMbseKJHIkDTj5XAj7ahJ4TNuHZ3eYPmU95R8fi7aNSlq2iOpwAar38J9faeRrgMuYS8Ck1asEM40.jpg",
      rating: 4,
      trailer: "https://www.youtube.com/embed/a-VLZ0T8WMo",
    },
    {
      id: 7,
      title: "Doctor Strange",
      description: "The Master of the Mystic Arts faces new threats.",
      posterURL:
        "https://i5.walmartimages.com/seo/Doctor-Strange-DVD-Disney-Action-Adventure_3f57e3ef-6683-4c74-aeba-eb926ed9b1c2.a431c893227db6936f7390fbc53696af.jpeg",
      rating: 4,
      trailer: "https://www.youtube.com/embed/tMRIOOvEeg4",
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [rateFilter, setRateFilter] = useState(0);

  const addMovie = (movie) => setMovies([...movies, movie]);

  const filteredMovies = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      m.rating >= rateFilter
  );

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="app">
            <h1>My Movie App</h1>

            <Filter
              titleFilter={titleFilter}
              setTitleFilter={setTitleFilter}
              rateFilter={rateFilter}
              setRateFilter={setRateFilter}
            />

            <AddMovie addMovie={addMovie} />
            <MovieList movies={filteredMovies} />
          </div>
        }
      />

      <Route
        path="/movie/:id"
        element={<MovieDescription movies={movies} />}
      />
    </Routes>
  );
}

export default App;
