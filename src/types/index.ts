import type { Movie } from "tmdb-ts";

export type HeaderProps = {
  searchTerm: string;
  setSearchTerm: (searchTerm: string) => void;
};

export type SearchProps = {
  searchTerm: string;
  onSearch: (searchTerm: string) => void;
};

export type MoviesProps = {
  movies: Movie[];
  moviesLoading: boolean;
  moviesError: string;
};

export type MovieCardProps = {
  movie: Movie;
};

export type TrendingMoviesProps = {
  trendingMovies: TrendingMovie[];
  trendingMoviesLoading: boolean;
  trendingMoviesError: string;
};

export type TrendingMovie = {
  $id: string;
  searchTerm: string;
  count: number;
  poster_url: string;
  movie_id: number;
  createdAt: Date;
  updatedAt: Date;
};
