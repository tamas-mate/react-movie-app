import { useEffect } from "react";

import Header from "./components/Header";
import Movies from "./components/Movies";
import TrendingMovies from "./components/TrendingMovies";
import { useMovies, useSearch } from "./hooks";

const App = () => {
  const { searchTerm, setSearchTerm, debouncedSearchTerm } = useSearch();
  const {
    movies,
    moviesLoading,
    moviesError,
    fetchMovies,
    trendingMovies,
    trendingMoviesLoading,
    trendingMoviesError,
    loadTrendingMovies,
  } = useMovies();

  useEffect(() => {
    loadTrendingMovies();
  }, [loadTrendingMovies]);

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [fetchMovies, debouncedSearchTerm]);

  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <TrendingMovies
          trendingMovies={trendingMovies}
          trendingMoviesLoading={trendingMoviesLoading}
          trendingMoviesError={trendingMoviesError}
        />
        <Movies
          movies={movies}
          moviesLoading={moviesLoading}
          moviesError={moviesError}
        />
      </div>
    </main>
  );
};

export default App;
