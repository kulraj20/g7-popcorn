import { Stack, Typography } from "@mui/material";
import { COLORS, FONTS } from "../theme";
import { NormalButton, PrimaryButton } from "../ui/Buttons";
import { StatusChip } from "../ui/StatusChip";

const styles = {
  row: {
    justifyContent: "space-between",
    alignItems: { xs: "flex-start", sm: "center" },
    px: 2.5,
    py: 2,
  },
  info: {
    flex: 1,
  },
  title: {
    fontWeight: FONTS.weights.bold,
  },
  actions: {
    alignItems: "center",
    flexShrink: 0,
    flexWrap: "wrap",
    rowGap: 1,
  },
  ownedButton: {
    py: 0.4,
    px: 1.75,
    backgroundColor: "transparent",
    borderColor: COLORS.taupe,
    "&.Mui-disabled": {
      color: COLORS.taupe,
      borderColor: `${COLORS.taupe}66`,
    },
    "& .MuiTypography-root": {
      fontSize: "16px",
    },
  },
  addButton: {
    py: 0.4,
    px: 1.75,
    "& .MuiTypography-root": {
      fontSize: "16px",
    },
  },
};

export function SharedMovieRow({
  movie,
  canAdd,
  alreadyAdded,
  isAdding,
  isAnyAdding,
  onAdd,
}) {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={styles.row}>
      <Stack spacing={0.5} sx={styles.info}>
        <Typography variant="body1" sx={styles.title}>
          {movie.title}
        </Typography>
        {movie.description && (
          <Typography variant="caption" color="text.secondary">
            {movie.description}
          </Typography>
        )}
      </Stack>

      <Stack direction="row" spacing={1.5} sx={styles.actions}>
        {movie.interest && <StatusChip label={movie.interest} />}

        {canAdd &&
          (alreadyAdded ? (
            <NormalButton disabled sx={styles.ownedButton}>
              In your watchlist
            </NormalButton>
          ) : (
            <PrimaryButton
              onClick={() => onAdd(movie)}
              disabled={isAnyAdding}
              sx={styles.addButton}
            >
              {isAdding ? "Adding..." : "+ Add to watchlist"}
            </PrimaryButton>
          ))}
      </Stack>
    </Stack>
  );
}
