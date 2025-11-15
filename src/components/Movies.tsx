import MovieCard from "./MovieCard";
import Spinner from "./Spinner";

import type { MoviesProps } from "../types";

const Movies = ({ movies, moviesLoading, moviesError }: MoviesProps) => {
  return (
    <section className="all-movies">
      <h2>All Movies</h2>
      {moviesLoading && <Spinner />}
      {moviesError && <p className="text-red-500">{moviesError}</p>}
      {!moviesLoading && !moviesError && movies.length === 0 && (
        <p className="text-white">No movies found</p>
      )}
      {!moviesLoading && !moviesError && (
        <ul>
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </ul>
      )}
    </section>
  );
};

export default Movies;
