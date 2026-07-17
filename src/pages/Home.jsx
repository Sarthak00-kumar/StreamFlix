import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";
import MovieCard from "../components/MovieCard";
import { tmdb, endpoints } from "../services/tmdb";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import Footer from "../components/Footer";
import Back from "../components/Back";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const { darkMode } = useContext(ThemeContext);
  useEffect(() => {
    async function searchMovies() {
      if (searchTerm.trim() === "") {
        setSearchResults([]);
        return;
      }

      try {
        const res = await tmdb.get("/search/movie", {
          params: {
            query: searchTerm,
          },
        });

        setSearchResults(res.data.results);
      } catch (err) {
        console.log(err);
      }
    }

    searchMovies();
  }, [searchTerm]);

  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        darkMode ? "bg-[#0F1117] text-white" : "bg-gray-100 text-black"
      }`}
    >
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {/* Hero only when not searching */}
      {searchTerm === "" && <Hero />}

      {/* Search Results */}
      {searchTerm !== "" ? (
        <div className="pt-28 px-8">
          <h1 className="text-4xl font-bold mb-8">Search Results</h1>

          {searchResults.length === 0 ? (
            <p className="text-gray-400 text-xl">No movies found.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {searchResults.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          <MovieRow title="🔥 Trending" fetchUrl={endpoints.trending} />

          <MovieRow title="⭐ Popular" fetchUrl={endpoints.popular} />

          <MovieRow title="🎬 Top Rated" fetchUrl={endpoints.topRated} />

          <MovieRow title="🚀 Upcoming" fetchUrl={endpoints.upcoming} />
          <Footer />
        </>
      )}
    </div>
  );
}

export default Home;
