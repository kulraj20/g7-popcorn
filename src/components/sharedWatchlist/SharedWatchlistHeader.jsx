import { Box, Stack } from "@mui/material";
import { COLORS } from "../theme";
import { PrimaryButton } from "../ui/Buttons";
import { BrandLogo } from "../ui/BrandLogo";
import { UserProfileCard } from "../layout/UserProfileCard";

const styles = {
  header: {
    borderBottom: `1px solid ${COLORS.taupe}33`,
    px: { xs: 2, md: 4 },
    py: 1.5,
    backgroundColor: COLORS.darkGray,
  },
  container: {
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: 1040,
    mx: "auto",
    width: "100%",
  },
  logoButton: {
    border: 0,
    p: 0,
    background: "transparent",
    cursor: "pointer",
    "&:focus-visible": {
      outline: `2px solid ${COLORS.gold}`,
      outlineOffset: 4,
    },
  },
  actions: {
    alignItems: "center",
  },
  watchlistButton: {
    py: 0.5,
    px: 2,
  },
  profileWrapper: {
    display: { xs: "none", md: "block" },
  },
  profileCard: {
    p: 0.75,
    width: "auto",
  },
};

export function SharedWatchlistHeader({
  currentUser,
  onGoToMyWatchlist,
  onSignOut,
}) {
  return (
    <Box component="header" sx={styles.header}>
      <Stack direction="row" sx={styles.container}>
        <Box
          component="button"
          type="button"
          onClick={onGoToMyWatchlist}
          aria-label="Go to your watchlist"
          sx={styles.logoButton}
        >
          <BrandLogo compact />
        </Box>

        <Stack direction="row" spacing={1.5} sx={styles.actions}>
          <PrimaryButton
            onClick={onGoToMyWatchlist}
            sx={styles.watchlistButton}
          >
            My Watchlist
          </PrimaryButton>
          {currentUser && (
            <Box sx={styles.profileWrapper}>
              <UserProfileCard
                name={currentUser.get("name")}
                email={currentUser.get("email")}
                onSignOut={onSignOut}
                sx={styles.profileCard}
              />
            </Box>
          )}
        </Stack>
      </Stack>
    </Box>
  );
}
