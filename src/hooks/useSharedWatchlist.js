import { useEffect, useState } from "react";
import {
  fetchSharedWatchlistByToken,
  getOwnedMovieTitles,
  importSharedMovieToWatchlist,
  normalizeMovieTitle,
} from "../services/sharingService";

const POLL_INTERVAL_MS = 5000;

export function useSharedWatchlist(token, currentUser) {
  const [data, setData] = useState({ watchlistName: "", movies: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [ownedTitles, setOwnedTitles] = useState(new Set());
  const [addingId, setAddingId] = useState(null);
  const [feedback, setFeedback] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError("");

    const loadWatchlist = (isBackground = false) => {
      fetchSharedWatchlistByToken(token)
        .then((res) => {
          if (mounted) {
            setData(res);
            setError("");
          }
        })
        .catch((err) => {
          if (mounted && !isBackground) {
            setError(err.message || "Could not load this shared watchlist.");
          }
        })
        .finally(() => {
          if (mounted && !isBackground) {
            setLoading(false);
          }
        });
    };

    loadWatchlist(false);

    const intervalId = setInterval(() => {
      if (document.visibilityState === "visible") {
        loadWatchlist(true);
      }
    }, POLL_INTERVAL_MS);

    return () => {
      mounted = false;
      clearInterval(intervalId);
    };
  }, [token]);

  useEffect(() => {
    if (!currentUser) {
      setOwnedTitles(new Set());
      return;
    }

    let mounted = true;
    getOwnedMovieTitles(currentUser)
      .then((titles) => {
        if (mounted) {
          setOwnedTitles(titles);
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, [currentUser]);

  function isMovieOwned(title) {
    return ownedTitles.has(normalizeMovieTitle(title));
  }

  async function addMovieToWatchlist(movie) {
    if (!currentUser || addingId) return;

    setAddingId(movie.id);
    try {
      await importSharedMovieToWatchlist(
        currentUser,
        movie,
        data.watchlistName,
      );

      setOwnedTitles((prev) => {
        const next = new Set(prev);
        next.add(normalizeMovieTitle(movie.title));
        return next;
      });

      setFeedback({
        open: true,
        message: `"${movie.title}" added to your watchlist!`,
        severity: "success",
      });
    } catch (err) {
      setFeedback({
        open: true,
        message: err?.message || "Could not add this movie to your watchlist.",
        severity: "error",
      });
    } finally {
      setAddingId(null);
    }
  }

  function closeFeedback() {
    setFeedback((prev) => ({ ...prev, open: false }));
  }

  return {
    data,
    loading,
    error,
    addingId,
    feedback,
    isMovieOwned,
    addMovieToWatchlist,
    closeFeedback,
  };
}
