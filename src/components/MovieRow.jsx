import { useEffect, useState } from "react";
import { tmdb } from "../services/tmdb";
import MovieCard from "./MovieCard";

function MovieRow({ title, fetchUrl }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies();
  }, [fetchUrl]);

  async function fetchMovies() {
    try {
      const res = await tmdb.get(fetchUrl);
      setMovies(res.data.results);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="px-8 py-8">
      <h2 className="mb-5 text-3xl font-bold">{title}</h2>

      <div
        className="
          flex
          gap-5
          overflow-x-auto
          scrollbar-hide
          pb-4
        "
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default MovieRow;
