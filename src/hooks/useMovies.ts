import { ID, Query, type Models } from "appwrite";
import { useCallback, useState } from "react";
import type { Movie } from "tmdb-ts";

import { MOVIES_ERROR, TRENDING_MOVIES_ERROR } from "../constants";
import { tablesDB } from "../lib/appwrite";
import { tmdb } from "../lib/tmdb";
import type { TrendingMovie } from "../types";

const databaseId = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const tableId = import.meta.env.VITE_APPWRITE_TABLE_ID;

const updateSearchCount = async (searchTerm: string, movie: Movie) => {
  try {
    const result = await tablesDB.listRows({
      databaseId,
      tableId: tableId,
      queries: [Query.equal("searchTerm", searchTerm)],
    });
    const existing = result.rows[0];
    const rowId = existing?.$id ?? ID.unique();
    const currentCount = existing?.count ?? 0;

    await tablesDB.upsertRow({
      databaseId,
      tableId: tableId,
      rowId,
      data: {
        searchTerm,
        count: currentCount + 1,
        movie_id: movie.id,
        poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      },
    });
  } catch (error) {
    console.error(error);
  }
};

const getTrendingMovies = async () => {
  let trendingMovies: TrendingMovie[] = [];

  try {
    const result = await tablesDB.listRows<Models.DefaultRow & TrendingMovie>({
      databaseId,
      tableId: tableId,
      queries: [Query.limit(5), Query.orderDesc("count")],
    });

    trendingMovies = result.rows;
  } catch (error) {
    console.error(error);
  }

  return trendingMovies;
};

export const useMovies = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [moviesLoading, setMoviesLoading] = useState(false);
  const [moviesError, setMoviesError] = useState<string>("");
  const [trendingMovies, setTrendingMovies] = useState<TrendingMovie[]>([]);
  const [trendingMoviesLoading, setTrendingMoviesLoading] = useState(false);
  const [trendingMoviesError, setTrendingMoviesError] = useState<string>("");

  const fetchMovies = useCallback(async (query?: string) => {
    setMoviesLoading(true);
    setMoviesError("");

    try {
      const movies = query
        ? await tmdb.search.movies({ query })
        : await tmdb.discover.movie({
            sort_by: "popularity.desc",
          });
      setMovies(movies.results);

      if (query && movies.results.length > 0) {
        await updateSearchCount(query, movies.results[0]);
      }
    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setMoviesError(MOVIES_ERROR);
    } finally {
      setMoviesLoading(false);
    }
  }, []);

  const loadTrendingMovies = useCallback(async () => {
    setTrendingMoviesLoading(true);
    setTrendingMoviesError("");

    try {
      const trendingMovies = await getTrendingMovies();
      setTrendingMovies(trendingMovies);
    } catch (error) {
      console.error(`Error fetching trending movies: ${error}`);
      setTrendingMoviesError(TRENDING_MOVIES_ERROR);
    } finally {
      setTrendingMoviesLoading(false);
    }
  }, []);

  return {
    movies,
    trendingMovies,
    moviesLoading,
    trendingMoviesLoading,
    moviesError,
    trendingMoviesError,
    fetchMovies,
    loadTrendingMovies,
  };
};
