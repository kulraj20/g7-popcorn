import { Box, Divider, Paper, Stack, Typography } from "@mui/material";
import { COLORS, FONTS } from "../theme";
import { SharedMovieRow } from "./SharedMovieRow";

const styles = {
  card: {
    backgroundColor: COLORS.darkGray,
    border: `1px solid ${COLORS.taupe}44`,
    borderRadius: 2,
    overflow: "hidden",
  },
  header: {
    justifyContent: "space-between",
    alignItems: "center",
    px: 2.5,
    py: 1.5,
    backgroundColor: COLORS.black,
    borderBottom: `1px solid ${COLORS.taupe}33`,
  },
  title: {
    fontWeight: FONTS.weights.bold,
  },
  count: {
    color: COLORS.gold,
    fontWeight: FONTS.weights.bold,
  },
  emptyState: {
    px: 2.5,
    py: 2.5,
  },
  divider: {
    borderColor: `${COLORS.taupe}22`,
  },
};

export function SharedWatchlistSection({
  label,
  movies,
  canAdd,
  addingId,
  isMovieOwned,
  onAddMovie,
}) {
  return (
    <Paper elevation={0} sx={styles.card}>
      <Stack direction="row" sx={styles.header}>
        <Typography variant="body1" sx={styles.title}>
          {label}
        </Typography>
        <Typography variant="body1" sx={styles.count}>
          {movies.length}
        </Typography>
      </Stack>

      {movies.length === 0 ? (
        <Box sx={styles.emptyState}>
          <Typography variant="caption" color="text.secondary">
            No movies in {label.toLowerCase()} yet.
          </Typography>
        </Box>
      ) : (
        <Stack divider={<Divider sx={styles.divider} />}>
          {movies.map((movie) => (
            <SharedMovieRow
              key={movie.id}
              movie={movie}
              canAdd={canAdd}
              alreadyAdded={isMovieOwned(movie.title)}
              isAdding={addingId === movie.id}
              isAnyAdding={Boolean(addingId)}
              onAdd={onAddMovie}
            />
          ))}
        </Stack>
      )}
    </Paper>
  );
}
