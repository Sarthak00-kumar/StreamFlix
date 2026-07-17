import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Watchlist() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const savedMovies = JSON.parse(localStorage.getItem("watchlist")) || [];

    setMovies(savedMovies);
  }, []);

  function removeMovie(id) {
    const updatedMovies = movies.filter((movie) => movie.id !== id);

    setMovies(updatedMovies);

    localStorage.setItem("watchlist", JSON.stringify(updatedMovies));
  }

  return (
    <div className="min-h-screen bg-[#0F1117] text-white px-8 py-10">
      <h1 className="text-5xl font-bold mb-10">❤️ My Watchlist</h1>

      {movies.length === 0 ? (
        <h2 className="text-gray-400 text-2xl">No Movies Added Yet</h2>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {movies.map((movie) => (
            <div key={movie.id} className="group">
              <Link to={`/movie/${movie.id}`}>
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="
                    rounded-xl
                    transition
                    duration-300
                    hover:scale-105
                  "
                />
              </Link>

              <h3 className="mt-3 font-semibold">{movie.title}</h3>

              <button
                onClick={() => removeMovie(movie.id)}
                className="
                  mt-3
                  w-full
                  bg-red-600
                  hover:bg-red-700
                  py-2
                  rounded-lg
                  transition
                "
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Watchlist;
