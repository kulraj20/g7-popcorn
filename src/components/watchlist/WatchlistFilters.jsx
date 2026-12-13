import {
  Box,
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

// Chip and IconButton sizes come from the theme (theme/components.js):
// chips are 34px, icon buttons and outlined buttons are 38px with a 6px
// radius. The selects below match the 38px controls.
const styles = {
  container: {
    backgroundColor: "transparent",
    border: "none",
    p: 0,
  },
  controls: {
    alignItems: "center",
    flexWrap: "wrap",
    rowGap: 1,
  },
  // Selects and the sort-direction arrow always share one line; on narrow
  // screens the selects shrink (their text ellipsises) instead of wrapping.
  // Only the reset link may drop to the next line.
  selectRow: {
    alignItems: "center",
    flexWrap: "nowrap",
    gap: { xs: 0.75, sm: 1 },
    minWidth: 0,
    maxWidth: "100%",
  },
  // Same quiet look as an unselected chip (transparent, grey text, taupe88
  // border). A changed (non-default) value turns gold, like a selected chip.
  select: (changed) => ({
    height: 38,
    minWidth: 0,
    flexShrink: 1,
    // Tighter padding on phones so all three selects fit beside the arrow.
    "& .MuiSelect-select.MuiInputBase-input.MuiOutlinedInput-input": {
      pl: { xs: 1.25, sm: 1.75 },
      pr: { xs: "30px", sm: "32px" },
    },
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
    mr: { xs: 0.5, sm: 0.75 },
    color: COLORS.taupe,
    fontWeight: FONTS.weights.regular,
  },
  directionButton: {
    flexShrink: 0,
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
        <Stack direction="row" useFlexGap spacing={1} sx={styles.controls}>
          <Stack direction="row" useFlexGap sx={styles.selectRow}>
            <Select
              size="small"
              value={genreFilter}
              onChange={(e) => onGenreChange(e.target.value)}
              inputProps={{ "aria-label": "Filter by genre" }}
              renderValue={(value) => (
                <>
                  <Box component="span" sx={styles.selectPrefix}>
                    Genre
                  </Box>
                  {value}
                </>
              )}
              sx={styles.select(genreFilter !== "All")}
            >
              {availableGenres.map((genre) => (
                <MenuItem key={genre} value={genre}>
                  {genre === "All" ? "All genres" : genre}
                </MenuItem>
              ))}
            </Select>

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
          </Stack>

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
