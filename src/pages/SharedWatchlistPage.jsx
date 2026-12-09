import {
  Alert,
  Box,
  CircularProgress,
  Divider,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import { COLORS } from "../components/theme";
import { StatusChip } from "../components/ui/StatusChip";
import { SharedWatchlistHeader } from "../components/sharedWatchlist/SharedWatchlistHeader";
import { SharedWatchlistFooter } from "../components/sharedWatchlist/SharedWatchlistFooter";
import { SharedWatchlistSection } from "../components/sharedWatchlist/SharedWatchlistSection";
import { useSharedWatchlist } from "../hooks/useSharedWatchlist";

const SECTIONS = [
  { key: "want to watch", label: "Want to Watch" },
  { key: "watching", label: "Watching" },
  { key: "watched", label: "Watched" },
];

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: COLORS.black,
    color: COLORS.cream,
    textAlign: "left",
  },
  main: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 860,
    mx: "auto",
    px: { xs: 2, md: 4 },
    py: { xs: 3, md: 5 },
  },
  loader: {
    alignItems: "center",
    py: 8,
  },
  errorAlert: {
    mb: 3,
  },
  hero: {
    justifyContent: "space-between",
    alignItems: { xs: "flex-start", md: "flex-end" },
  },
  kicker: {
    color: COLORS.gold,
    textTransform: "uppercase",
  },
  heading: {
    fontSize: { xs: "32px", md: "45px" },
  },
  badges: {
    alignItems: "center",
    flexWrap: "wrap",
    rowGap: 1,
  },
  countBadge: {
    backgroundColor: COLORS.darkGray,
    border: `1px solid ${COLORS.gold}`,
  },
  infoBadge: {
    backgroundColor: "transparent",
    border: `1px solid ${COLORS.taupe}`,
    color: COLORS.cream,
  },
  divider: {
    borderColor: `${COLORS.taupe}44`,
  },
  feedbackAlert: (severity) => ({
    backgroundColor: COLORS.black,
    color: severity === "success" ? COLORS.gold : COLORS.cream,
    border: `1px solid ${severity === "success" ? COLORS.gold : COLORS.red}`,
  }),
};

export function SharedWatchlistPage({
  token,
  currentUser,
  onGoToMyWatchlist,
  onSignOut,
}) {
  const {
    data,
    loading,
    error,
    addingId,
    feedback,
    isMovieOwned,
    addMovieToWatchlist,
    closeFeedback,
  } = useSharedWatchlist(token, currentUser);

  return (
    <Box sx={styles.page}>
      <SharedWatchlistHeader
        currentUser={currentUser}
        onGoToMyWatchlist={onGoToMyWatchlist}
        onSignOut={onSignOut}
      />

      <Box component="main" sx={styles.main}>
        {loading ? (
          <Stack sx={styles.loader}>
            <CircularProgress />
          </Stack>
        ) : error ? (
          <Alert severity="error" sx={styles.errorAlert}>
            {error}
          </Alert>
        ) : (
          <Stack spacing={4}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={2}
              sx={styles.hero}
            >
              <Stack spacing={0.5}>
                <Typography variant="caption" sx={styles.kicker}>
                  Shared Watchlist
                </Typography>
                <Typography variant="h1" sx={styles.heading}>
                  {data.watchlistName}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Browse and explore the movies in this collection.
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1} sx={styles.badges}>
                <StatusChip
                  label={`${data.movies.length} movies`}
                  textColor={COLORS.gold}
                  sx={styles.countBadge}
                />
                <StatusChip
                  label="Read-only"
                  textColor={COLORS.cream}
                  sx={styles.infoBadge}
                />
                <StatusChip
                  label="No sign-in"
                  textColor={COLORS.cream}
                  sx={styles.infoBadge}
                />
              </Stack>
            </Stack>

            <Divider sx={styles.divider} />

            <Stack spacing={3}>
              {SECTIONS.map((section) => (
                <SharedWatchlistSection
                  key={section.key}
                  label={section.label}
                  movies={data.movies.filter((m) => m.status === section.key)}
                  canAdd={Boolean(currentUser)}
                  addingId={addingId}
                  isMovieOwned={isMovieOwned}
                  onAddMovie={addMovieToWatchlist}
                />
              ))}
            </Stack>
          </Stack>
        )}
      </Box>

      <SharedWatchlistFooter onGoToMyWatchlist={onGoToMyWatchlist} />

      <Snackbar
        open={feedback.open}
        autoHideDuration={3500}
        onClose={closeFeedback}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={closeFeedback}
          severity={feedback.severity}
          sx={styles.feedbackAlert(feedback.severity)}
        >
          {feedback.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
