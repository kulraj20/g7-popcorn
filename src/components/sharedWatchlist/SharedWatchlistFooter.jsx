import { Box, Stack, Typography } from "@mui/material";
import { COLORS } from "../theme";
import { NormalButton } from "../ui/Buttons";
import { BrandLogo } from "../ui/BrandLogo";

const styles = {
  footer: {
    borderTop: `1px solid ${COLORS.taupe}33`,
    px: { xs: 2, md: 4 },
    py: 2.5,
    backgroundColor: COLORS.darkGray,
  },
  container: {
    justifyContent: "space-between",
    alignItems: { xs: "stretch", sm: "center" },
    maxWidth: 1040,
    mx: "auto",
    width: "100%",
  },
};

export function SharedWatchlistFooter({ onGoToMyWatchlist }) {
  return (
    <Box component="footer" sx={styles.footer}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={styles.container}
      >
        <Stack spacing={0.75}>
          <BrandLogo compact />
          <Typography variant="caption" color="text.secondary">
            Keep a close movie for the right night.
          </Typography>
        </Stack>

        <NormalButton onClick={onGoToMyWatchlist}>
          Start your own watchlist →
        </NormalButton>
      </Stack>
    </Box>
  );
}
