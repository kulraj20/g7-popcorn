import { Chip, Paper, Stack, Typography } from "@mui/material";
import { COLORS, FONTS } from "../theme";

const RATING_OPTIONS = [
  { value: "All", label: "All ratings" },
  { value: "4", label: "4+ stars" },
  { value: "3", label: "3+ stars" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "title", label: "Title" },
  { value: "rating", label: "Top rated" },
];

function FilterGroup({ label, children }) {
  return (
    <Stack spacing={0.75}>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ fontSize: "14px" }}
      >
        {label}
      </Typography>
      <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: "wrap" }}>
        {children}
      </Stack>
    </Stack>
  );
}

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
  return (
    <Paper
      elevation={0}
      sx={{
        border: `1px solid ${COLORS.taupe}44`,
        borderRadius: 2,
        p: { xs: 2, md: 2.5 },
      }}
    >
      <Stack spacing={2}>
        <Typography
          variant="body1"
          sx={{
            fontWeight: FONTS.weights.bold,
            minHeight: 36,
            display: "flex",
            alignItems: "center",
          }}
        >
          Filters and sorting
        </Typography>

        <FilterGroup label="GENRE">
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
              />
            );
          })}
        </FilterGroup>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 2, sm: 3 }}
          sx={{ alignItems: { xs: "flex-start", sm: "flex-end" } }}
        >
          <FilterGroup label="RATING">
            {RATING_OPTIONS.map(({ value, label }) => {
              const selected = ratingFilter === value;
              return (
                <Chip
                  key={value}
                  label={label}
                  clickable
                  aria-pressed={selected}
                  onClick={() => onRatingChange(value)}
                  color={selected ? "primary" : "default"}
                  variant={selected ? "filled" : "outlined"}
                />
              );
            })}
          </FilterGroup>

          <FilterGroup label="SORT BY">
            {SORT_OPTIONS.map(({ value, label }) => {
              const selected = sortBy === value;
              const directionLabel =
                sortDirection === "asc" ? "ascending" : "descending";
              const chipLabel = selected
                ? `${label} ${sortDirection === "asc" ? "↑" : "↓"}`
                : label;

              return (
                <Chip
                  key={value}
                  label={chipLabel}
                  clickable
                  aria-pressed={selected}
                  aria-label={
                    selected
                      ? `${label}, sorted ${directionLabel}. Click to reverse order.`
                      : `Sort by ${label}`
                  }
                  onClick={() => onSortChange(value)}
                  color={selected ? "primary" : "default"}
                  variant={selected ? "filled" : "outlined"}
                />
              );
            })}

            {hasActiveFilters && (
              <Chip
                label="Reset All"
                clickable
                onClick={onReset}
                aria-label="Reset filters and sorting"
                variant="dashed"
                sx={{ ml: 2 }}
              />
            )}
          </FilterGroup>
        </Stack>
      </Stack>
    </Paper>
  );
}
