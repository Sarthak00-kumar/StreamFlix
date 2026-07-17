import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { tmdb } from "../services/tmdb";
import { FaArrowLeft, FaHeart, FaStar } from "react-icons/fa";
import MovieCard from "../components/MovieCard";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [relatedMovies, setRelatedMovies] = useState([]);

  useEffect(() => {
    fetchMovie();
    fetchRelatedMovies();
  }, [id]);

  async function fetchMovie() {
    try {
      const res = await tmdb.get(`/movie/${id}`);
      setMovie(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  async function fetchRelatedMovies() {
    try {
      const res = await tmdb.get(`/movie/${id}/recommendations`);
      setRelatedMovies(res.data.results.slice(0, 10));
    } catch (err) {
      console.log(err);
    }
  }

  function addToWatchlist() {
    const watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

    const alreadyExists = watchlist.find((item) => item.id === movie.id);

    if (alreadyExists) {
      alert("⚠ Movie already in Watchlist");
      return;
    }

    watchlist.push(movie);

    localStorage.setItem("watchlist", JSON.stringify(watchlist));

    alert("❤️ Movie Added Successfully");
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-[#0F1117] flex items-center justify-center">
        <div className="w-14 h-14 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[#0F1117] text-white">
      {/* Backdrop */}

      <div
        className="relative h-[60vh] bg-cover bg-center"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <button
          onClick={() => navigate(-1)}
          className="
            absolute
            top-6
            left-6
            z-20
            rounded-full
            bg-white/20
            p-3
            transition
            hover:bg-red-600
          "
        >
          <FaArrowLeft />
        </button>
      </div>

      {/* Movie Details */}

      <div className="max-w-6xl mx-auto px-8 -mt-40 relative z-10">
        <div className="flex gap-10">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-72 rounded-2xl shadow-2xl"
          />

          <div>
            <h1 className="text-5xl font-bold">{movie.title}</h1>

            <div className="flex gap-6 mt-6 text-lg">
              <span className="flex items-center gap-2">
                <FaStar className="text-yellow-400" />
                {movie.vote_average.toFixed(1)}
              </span>

              <span>📅 {movie.release_date}</span>

              <span>⏱ {movie.runtime} min</span>
            </div>

            <div className="flex gap-3 mt-6 flex-wrap">
              {movie.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="
                    bg-red-600
                    px-4
                    py-2
                    rounded-full
                  "
                >
                  {genre.name}
                </span>
              ))}
            </div>
            <p
              className="
    mt-8
    text-lg
    leading-9
    text-gray-300
    max-w-3xl
  "
            >
              {movie.overview}
            </p>

            <div className="mt-10 flex gap-5">
              <button
                className="
      flex
      items-center
      justify-center
      gap-3
      bg-red-600
      hover:bg-red-700
      px-8
      py-4
      rounded-xl
      text-lg
      font-semibold
      transition-all
      duration-300
      hover:scale-105
      hover:shadow-red-600/50
hover:shadow-xl
    "
              >
                ▶ Watch
              </button>

              <button
                onClick={addToWatchlist}
                className="
      flex
      items-center
      justify-center
      gap-3
      bg-red-600
      hover:bg-red-700
      px-8
      py-4
      rounded-xl
      text-lg
      font-semibold
      transition-all
      duration-300
      hover:scale-105
      hover:shadow-red-600/50
hover:shadow-xl
    "
              >
                <FaHeart />
                Add to Watchlist
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Movies */}

      <div className="max-w-7xl mx-auto px-8 mt-20 pb-20">
        <h2 className="text-3xl font-bold mb-8">🎬 Recommended for you</h2>

        <div
          className="
            flex
            gap-5
            overflow-x-auto
            scrollbar-hide
            pb-4
          "
        >
          {relatedMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
