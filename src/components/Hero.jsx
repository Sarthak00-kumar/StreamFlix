import { useEffect, useState } from "react";
import { tmdb, endpoints } from "../services/tmdb";

function Hero() {
  const [movies, setMovies] = useState([]);
  const [current, setCurrent] = useState(0);

  // Fetch Trending Movies
  useEffect(() => {
    fetchMovies();
  }, []);

  // Auto Slide Every 5 Seconds
  useEffect(() => {
    if (movies.length === 0) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % movies.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [movies]);

  async function fetchMovies() {
    try {
      const res = await tmdb.get(endpoints.trending);
      setMovies(res.data.results);
    } catch (err) {
      console.log(err);
    }
  }

  if (movies.length === 0) return null;

  const movie = movies[current];

  return (
    <div
      className="relative h-[85vh] bg-cover bg-center transition-all duration-1000"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F1117] via-transparent to-transparent"></div>

      {/* Movie Content */}
      <div className="absolute bottom-24 left-16 max-w-xl z-10 animate-pulse">
        <h1 className="text-6xl font-bold mb-5">{movie.title}</h1>

        <div className="flex gap-6 mb-5 text-lg">
          <span>⭐ {movie.vote_average.toFixed(1)}</span>
          <span>📅 {movie.release_date}</span>
        </div>

        <p className="text-lg text-gray-300 line-clamp-3">{movie.overview}</p>

        <div className="flex gap-5 mt-8">
          <button
            className="
              bg-red-600
              hover:bg-red-700
              px-8
              py-3
              rounded-xl
              font-semibold
              transition-all
              duration-300
              hover:scale-105
              hover:shadow-red-600/50
              hover:shadow-xl
            "
          >
            ▶ Explore Details
          </button>

          <button
            className="
              border
              border-white
              px-8
              py-3
              rounded-xl
              transition-all
              duration-300
              hover:bg-white
              hover:text-black
              hover:scale-105
              hover:shadow-red-600/50
              hover:shadow-xl
            "
          >
            ❤️ Watchlist
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
