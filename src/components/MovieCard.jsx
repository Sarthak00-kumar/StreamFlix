
import { Link } from "react-router-dom";
import { FaHeart, FaPlay } from "react-icons/fa";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`}>
      <div
        className="
          group
          relative
          w-44
          flex-shrink-0
          cursor-pointer
          overflow-hidden
          rounded-2xl
          transition-all
          duration-500
          ease-out
          hover:-translate-y-5
          hover:scale-105
          hover:z-30
          hover:shadow-2xl
          hover:shadow-red-600/40
        "
      >
        {/* Poster */}

        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="
            h-64
            w-full
            object-cover
            transition-all
            duration-500
            group-hover:scale-110
            group-hover:brightness-50
          "
        />

        {/* Overlay */}

        <div
          className="
            absolute
            inset-0
            flex
            flex-col
            justify-end
            bg-gradient-to-t
            from-black
            via-black/50
            to-transparent
            opacity-0
            transition-all
            duration-500
            group-hover:opacity-100
            p-4
          "
        >
          <h3 className="text-white font-bold text-base line-clamp-2">
            {movie.title}
          </h3>

          <div className="flex items-center justify-between mt-2">
            <span className="text-yellow-400 text-sm font-semibold">
              ⭐ {movie.vote_average.toFixed(1)}
            </span>

            <span className="text-gray-300 text-xs">
              {movie.release_date?.split("-")[0]}
            </span>
          </div>

          <div className="flex gap-2 mt-4">
            <button
              className="
                flex-1
                flex
                items-center
                justify-center
                gap-2
                bg-red-600
                py-2
                rounded-lg
                text-sm
                font-semibold
                transition
                hover:bg-red-700
                hover:shadow-red-600/50
hover:shadow-xl
              "
            >
              <FaPlay />
              Details
            </button>

            <button
              className="
                flex
                items-center
                justify-center
                bg-white/20
                backdrop-blur-sm
                p-2.5
                rounded-lg
                transition
                hover:bg-red-600
                hover:shadow-red-600/50
hover:shadow-xl
              "
            >
              <FaHeart />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
