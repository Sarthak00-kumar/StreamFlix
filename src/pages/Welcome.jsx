import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { tmdb, endpoints } from "../services/tmdb";
import Back from "../components/Back";

function Welcome() {
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchMovie() {
      try {
        const res = await tmdb.get(endpoints.trending);

        // Random Movie of the Day
        const movies = res.data.results;
        const randomMovie = movies[Math.floor(Math.random() * movies.length)];

        setMovie(randomMovie);
      } catch (err) {
        console.log(err);
      }
    }

    fetchMovie();

    const timer = setTimeout(() => {
      navigate("/home");
    }, 5500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-red-950 text-white animate-fadeIn">
      {/* Back Button */}
      <Back />

      {/* Logo */}
      <div className="absolute top-8 left-28">
        <h1 className="text-5xl font-extrabold text-blue-500">StreamFlix</h1>
      </div>

      {/* Main Content */}
      <div className="text-center px-6">
        <h2 className="text-5xl font-bold text-blue-200">
          Welcome Back, Explorer👋
        </h2>

        {/* Movie of the Day */}

        <div className="mt-12">
          <p className="text-red-500 text-xl font-semibold uppercase tracking-wide">
            🔥 Trending Pick of the Week
          </p>

          <h2 className="mt-3 text-4xl font-bold text-white">
            {movie ? movie.title : "Loading..."}
          </h2>
        </div>

        <p className="mt-10 text-xl text-gray-300 italic">
          🍿 Your next favorite movie awaits...
        </p>

        <p className="mt-2 text-gray-400">Loading your entertainment...</p>

        {/* Loader */}

        <div className="mt-12 flex justify-center gap-3">
          <span className="w-4 h-4 bg-red-600 rounded-full animate-bounce"></span>

          <span
            className="w-4 h-4 bg-red-500 rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></span>

          <span
            className="w-4 h-4 bg-red-400 rounded-full animate-bounce"
            style={{ animationDelay: "0.4s" }}
          ></span>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
