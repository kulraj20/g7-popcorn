// src/hooks/useMovieFilters.js
import { useMemo, useState } from "react";

const BASE_GENRES = ["Action", "Comedy", "Drama", "Sci-Fi", "Horror", "Serial"];

export function useMovieFilters(movies) {
  const [genreFilter, setGenreFilter] = useState("All");
  const [ratingFilter, setRatingFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [sortDirection, setSortDirection] = useState("desc");

  const handleSortChange = (nextSortBy) => {
    if (sortBy === nextSortBy) {
      setSortDirection((curr) => (curr === "asc" ? "desc" : "asc"));
      return;
    }
    setSortBy(nextSortBy);
    setSortDirection(nextSortBy === "title" ? "asc" : "desc");
  };

  const resetFilters = () => {
    setGenreFilter("All");
    setRatingFilter("All");
    setSortBy("newest");
    setSortDirection("desc");
  };

  const hasActiveFilters =
    genreFilter !== "All" ||
    ratingFilter !== "All" ||
    sortBy !== "newest" ||
    sortDirection !== "desc";

  const availableGenres = useMemo(() => {
    const custom = movies.map((m) => m.genre).filter(Boolean);
    return ["All", ...new Set([...BASE_GENRES, ...custom])];
  }, [movies]);

  const filteredMovies = useMemo(() => {
    const filtered = movies.filter((movie) => {
      if (genreFilter !== "All" && movie.genre !== genreFilter) return false;
      if (
        ratingFilter !== "All" &&
        (movie.rating || 0) < Number(ratingFilter)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...filtered];
    const dir = sortDirection === "asc" ? 1 : -1;

    if (sortBy === "title") {
      sorted.sort((a, b) => dir * a.title.localeCompare(b.title));
    } else if (sortBy === "rating") {
      sorted.sort((a, b) => dir * ((a.rating || 0) - (b.rating || 0)));
    } else if (sortBy === "newest" && sortDirection === "asc") {
      sorted.reverse();
    }

    return sorted;
  }, [movies, genreFilter, ratingFilter, sortBy, sortDirection]);

  return {
    filteredMovies,
    availableGenres,
    genreFilter,
    setGenreFilter,
    ratingFilter,
    setRatingFilter,
    sortBy,
    sortDirection,
    handleSortChange,
    resetFilters,
    hasActiveFilters,
  };
}
