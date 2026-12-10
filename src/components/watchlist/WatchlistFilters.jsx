import {
  Box,
  Chip,
  IconButton,
  Link,
  MenuItem,
  Paper,
  Select,
  Stack,
} from "@mui/material";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import { COLORS, FONTS } from "../theme";

const RATING_OPTIONS = [
  { value: "All", label: "Any" },
  { value: "4", label: "4+ stars" },
  { value: "3", label: "3+ stars" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "title", label: "Title" },
  { value: "rating", label: "Top rated" },
];

// Narrowest a genre chip may get. The grid fits as many columns as it can
// and stretches them to equal width, so wrapped rows line up.
const GENRE_MIN_WIDTH = 104;

// Chip and IconButton sizes come from the theme (theme/components.js):
// chips are 34px, icon buttons and outlined buttons are 38px with a 6px
// radius. The selects below match the 38px controls.
const styles = {
  container: {
    backgroundColor: "transparent",
    border: "none",
    p: 0,
  },
  genreGrid: {
    display: "grid",
    gridTemplateColumns: `repeat(auto-fill, minmax(${GENRE_MIN_WIDTH}px, 1fr))`,
    gap: 1,
  },
  // Unselected chips use the grey text colour (taupe, the theme's
  // text.secondary) so the selected gold chip stands out; cream on hover.
  genreChip: (selected) => ({
    width: "100%",
    ...(!selected && {
      color: COLORS.taupe,
      "&:hover": { color: COLORS.cream },
    }),
  }),
  controls: {
    alignItems: "center",
  },
  // Same quiet look as an unselected chip (transparent, grey text, taupe88
  // border). A changed (non-default) value turns gold, like a selected chip.
  select: (changed) => ({
    height: 38,
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: FONTS.weights.bold,
    color: changed ? COLORS.gold : COLORS.taupe,
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: changed ? COLORS.gold : `${COLORS.taupe}88`,
    },
    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: COLORS.gold },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: COLORS.gold,
    },
    "& .MuiSvgIcon-root": { color: changed ? COLORS.gold : COLORS.taupe },
  }),
  selectPrefix: {
    mr: 0.75,
    color: COLORS.taupe,
    fontWeight: FONTS.weights.regular,
  },
  directionButton: {
    color: COLORS.taupe,
    borderColor: `${COLORS.taupe}88`,
  },
  // Sits right after the controls with a normal gap (not pushed to the
  // edge), vertically centred on the 38px controls.
  resetLink: {
    ml: 1,
    height: 38,
    display: "inline-flex",
    alignItems: "center",
    fontSize: "14px",
    whiteSpace: "nowrap",
    color: COLORS.gold,
    textDecorationColor: COLORS.gold,
    "&:hover": { color: COLORS.taupe },
  },
};

const optionLabel = (options, value) =>
  options.find((o) => o.value === value)?.label ?? value;

export function WatchlistFilters({
  availableGenres,
  genreFilter,
  onGenreChange,
  ratingFilter,
  onRatingChange,
  sortBy,
  sortDirection,
  onSortChange,
  hasActiveFilters,
  onReset,
}) {
  const isAsc = sortDirection === "asc";

  return (
    <Paper elevation={0} sx={styles.container}>
      <Stack spacing={1.5}>
        <Box role="group" aria-label="Filter by genre" sx={styles.genreGrid}>
          {availableGenres.map((genre) => {
            const selected = genreFilter === genre;
            return (
              <Chip
                key={genre}
                label={genre === "All" ? "All genres" : genre}
                clickable
                aria-pressed={selected}
                onClick={() => onGenreChange(genre)}
                color={selected ? "primary" : "default"}
                variant={selected ? "filled" : "outlined"}
                sx={styles.genreChip(selected)}
              />
            );
          })}
        </Box>

        <Stack direction="row" useFlexGap spacing={1} sx={styles.controls}>
          <Select
            size="small"
            value={ratingFilter}
            onChange={(e) => onRatingChange(e.target.value)}
            inputProps={{ "aria-label": "Filter by rating" }}
            renderValue={(value) => (
              <>
                <Box component="span" sx={styles.selectPrefix}>
                  Rating
                </Box>
                {optionLabel(RATING_OPTIONS, value)}
              </>
            )}
            sx={styles.select(ratingFilter !== "All")}
          >
            {RATING_OPTIONS.map(({ value, label }) => (
              <MenuItem key={value} value={value}>
                {label}
              </MenuItem>
            ))}
          </Select>

          <Select
            size="small"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            inputProps={{ "aria-label": "Sort by" }}
            renderValue={(value) => (
              <>
                <Box component="span" sx={styles.selectPrefix}>
                  Sort
                </Box>
                {optionLabel(SORT_OPTIONS, value)}
              </>
            )}
            sx={styles.select(sortBy !== "newest")}
          >
            {SORT_OPTIONS.map(({ value, label }) => (
              <MenuItem key={value} value={value}>
                {label}
              </MenuItem>
            ))}
          </Select>

          <IconButton
            onClick={() => onSortChange(sortBy)}
            sx={styles.directionButton}
            aria-label={`Sorted ${isAsc ? "ascending" : "descending"}. Click to reverse order.`}
          >
            {isAsc ? (
              <ArrowUpwardIcon fontSize="small" />
            ) : (
              <ArrowDownwardIcon fontSize="small" />
            )}
          </IconButton>

          {hasActiveFilters && (
            <Link
              component="button"
              type="button"
              onClick={onReset}
              aria-label="Reset filters and sorting"
              underline="always"
              sx={styles.resetLink}
            >
              Reset all
            </Link>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
}
