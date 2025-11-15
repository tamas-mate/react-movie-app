import Spinner from "./Spinner";

import type { TrendingMoviesProps } from "../types";

const TrendingMovies = ({
  trendingMovies,
  trendingMoviesLoading,
  trendingMoviesError,
}: TrendingMoviesProps) => {
  if (trendingMovies.length === 0) return null;

  if (trendingMoviesLoading) return <Spinner />;

  if (trendingMoviesError)
    return <p className="text-red-500">{trendingMoviesError}</p>;

  return (
    <section className="trending">
      <h2>Trending Movies</h2>
      <ul>
        {trendingMovies.map((movie, index) => (
          <li key={movie.$id}>
            <p>{++index}</p>
            <img src={movie.poster_url} alt="Trending Movie" />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default TrendingMovies;
