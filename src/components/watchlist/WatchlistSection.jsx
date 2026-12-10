import { useRef, useState } from "react";
import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import AddMovieForm from "../addMovieForm/AddMovieForm";
import { MovieCard } from "./MovieCard";
import { ShareWatchlistPanel } from "../ShareWatchlistPanel";
import { WatchlistFilters } from "./WatchlistFilters";
import { NavigationMenu } from "../layout/NavigationMenu";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import { FONTS } from "../theme";
import { useWatchlist } from "../../hooks/useWatchlist";
import { useMovieFilters } from "../../hooks/useMovieFilters";

const STATUS_OPTIONS = ["Want to Watch", "Watching", "Watched"];

export function WatchlistSection({
  user,
  onPreviewShared,
  navItems,
  activeStatus,
  onViewChange,
}) {
  const { movies, isLoading, error, saveMovie, removeMovie, moveMovie } =
    useWatchlist(user);
  const filters = useMovieFilters(movies);

  const [showForm, setShowForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [movieToDelete, setMovieToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const boardRef = useRef(null);

  const openForm = (movie = null) => {
    setEditingMovie(movie);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingMovie(null);
  };

  const handleConfirmDelete = async () => {
    if (!movieToDelete || isDeleting) return;
    setIsDeleting(true);
    await removeMovie(movieToDelete.id);
    setIsDeleting(false);
    setMovieToDelete(null);
  };

  const handleScrollToBoard = () => {
    onViewChange?.("Want to Watch");
    boardRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const nextMovies = movies
    .filter((m) => m.status === "Want to Watch")
    .slice(0, 2);
  const visibleStatuses = activeStatus ? [activeStatus] : STATUS_OPTIONS;
  const navItemsWithCounts = navItems?.map((item) => ({
    ...item,
    count: filters.filteredMovies.filter((m) => m.status === item.id).length,
  }));

  return (
    <Stack spacing={3.5} sx={{ width: "100%", textAlign: "left" }}>
      <Stack spacing={2.5}>
        <ShareWatchlistPanel
          user={user}
          nextMovies={nextMovies}
          onAddMovieClick={() => openForm()}
          onPreviewShared={onPreviewShared}
          onGoToWatchlist={handleScrollToBoard}
        />

        {navItems && (
          <NavigationMenu
            items={navItemsWithCounts}
            activeView={activeStatus}
            onViewChange={onViewChange}
          />
        )}

        <WatchlistFilters
          {...filters}
          onGenreChange={filters.setGenreFilter}
          onRatingChange={filters.setRatingFilter}
          onSortChange={filters.handleSortChange}
          onReset={filters.resetFilters}
        />
      </Stack>

      {error && <Alert severity="error">{error}</Alert>}

      <Box id="watchlist-board" ref={boardRef}>
        {isLoading ? (
          <Stack sx={{ alignItems: "center", py: 6 }}>
            <CircularProgress />
          </Stack>
        ) : (
          <Stack spacing={3}>
            {visibleStatuses.map((statusName) => {
              const columnMovies = filters.filteredMovies.filter(
                (m) => m.status === statusName,
              );

              return (
                <Stack key={statusName} spacing={1.5}>
                  {/* With a tab active, the tab already shows the name and count. */}
                  {!activeStatus && (
                    <>
                      <Stack
                        direction="row"
                        sx={{
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Typography
                          variant="body1"
                          fontWeight={FONTS.weights.bold}
                        >
                          {statusName}
                        </Typography>
                        <Chip
                          label={columnMovies.length}
                          variant="dashed"
                          size="small"
                        />
                      </Stack>

                      <Divider />
                    </>
                  )}

                  {columnMovies.length === 0 ? (
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ textAlign: "center", py: 2 }}
                    >
                      No movies in {statusName.toLowerCase()}.
                    </Typography>
                  ) : (
                    <Stack spacing={2}>
                      {columnMovies.map((movie) => (
                        <MovieCard
                          key={movie.id}
                          movie={movie}
                          readOnlyRating
                          onEdit={() => openForm(movie)}
                          onDelete={() => setMovieToDelete(movie)}
                          moveOptions={STATUS_OPTIONS.filter(
                            (s) => s !== movie.status,
                          )}
                          onMoveChange={(newStatus) =>
                            moveMovie(movie.id, newStatus)
                          }
                        />
                      ))}
                    </Stack>
                  )}
                </Stack>
              );
            })}
          </Stack>
        )}
      </Box>

      {showForm && (
        <AddMovieForm
          todo={editingMovie}
          onClose={closeForm}
          onSave={(movieData) => saveMovie(movieData, editingMovie?.id)}
        />
      )}

      <ConfirmDialog
        open={Boolean(movieToDelete)}
        title="Delete movie?"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onClose={() => setMovieToDelete(null)}
      >
        Are you sure you want to delete <strong>{movieToDelete?.title}</strong>?
        This action cannot be undone.
      </ConfirmDialog>
    </Stack>
  );
}
