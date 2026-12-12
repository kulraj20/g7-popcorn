import { useState, useEffect } from "react";
import { Box, Stack, Typography, Snackbar, Alert } from "@mui/material";
import { COLORS, FONTS } from "./theme";
import { NormalButton, PrimaryButton } from "./ui/Buttons";
import { CustomLink } from "./ui/CustomLink";
import { getOrCreateSharedLink } from "../services/sharingService";

const styles = {
  root: {
    width: "100%",
    textAlign: "left",
  },
  hero: {
    justifyContent: "space-between",
    alignItems: { xs: "stretch", md: "center" },
  },
  heading: {
    fontSize: { xs: "32px", md: "45px" },
  },
  // Both buttons share one height; on phones they split the row evenly.
  buttonRow: {
    "& > .MuiButton-root": {
      minHeight: 44,
      flex: { xs: 1, sm: "none" },
    },
  },
  snackbarLink: {
    ml: 1,
  },
};

export function ShareWatchlistPanel({
  user,
  nextMovies = [],
  onAddMovieClick,
  onPreviewShared,
  onGoToWatchlist,
}) {
  const [shareData, setShareData] = useState({ token: "", shareUrl: "" });
  const [loading, setLoading] = useState(false);
  const [copiedOpen, setCopiedOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    if (user) {
      getOrCreateSharedLink(user)
        .then((data) => {
          if (mounted) setShareData(data);
        })
        .catch(() => {});
    }
    return () => {
      mounted = false;
    };
  }, [user]);

  async function handleCopyShareLink() {
    setError("");
    setLoading(true);
    try {
      const data = shareData.shareUrl
        ? shareData
        : await getOrCreateSharedLink(user);
      setShareData(data);
      await navigator.clipboard.writeText(data.shareUrl);
      setCopiedOpen(true);
    } catch {
      setError("Could not generate or copy the share link.");
    } finally {
      setLoading(false);
    }
  }

  async function handleViewSharedPage(e) {
    e.preventDefault();
    setError("");
    try {
      const data = shareData.token
        ? shareData
        : await getOrCreateSharedLink(user);
      setShareData(data);
      onPreviewShared(data.token);
    } catch {
      setError("Could not open your shared page preview.");
    }
  }

  function handleGoToWatchlistClick(e) {
    e.preventDefault();
    if (onGoToWatchlist) {
      onGoToWatchlist();
    }
  }

  const userName = user?.get("name");

  return (
    <Stack spacing={4} sx={styles.root}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={styles.hero}
      >
        <Stack spacing={0.5}>
          <Typography variant="h1" sx={styles.heading}>
            {userName ? `${userName}'s Watchlist` : "Watchlist"}
          </Typography>
          <Box>
            <CustomLink href="#view-shared" onClick={handleViewSharedPage}>
              View shared page →
            </CustomLink>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1.5} sx={styles.buttonRow}>
          <NormalButton
            onClick={handleCopyShareLink}
            disabled={loading}
            sx={{
              minHeight: 44,
              px: 2.5,
              backgroundColor: "transparent",
              color: COLORS.taupe,
              borderColor: `${COLORS.taupe}88`,
              "& .MuiTypography-root": { fontSize: "16px" },
              "&:hover": {
                backgroundColor: `${COLORS.taupe}12`,
                color: COLORS.cream,
                borderColor: COLORS.cream,
              },
            }}
          >
            {loading ? "Generating..." : "Share Watchlist"}
          </NormalButton>
          <PrimaryButton
            onClick={onAddMovieClick}
            sx={{
              minHeight: 44,
              px: { xs: 2, md: 3 },
              backgroundColor: COLORS.gold,
              borderColor: COLORS.gold,
              color: COLORS.black,
              fontWeight: FONTS.weights.bold,
              boxShadow: `0 2px 8px ${COLORS.gold}55`,
              "& .MuiTypography-root": {
                fontSize: "16px",
                fontWeight: FONTS.weights.bold,
              },
              "&:hover": {
                backgroundColor: "#D8B66C",
                borderColor: "#D8B66C",
                boxShadow: `0 3px 10px ${COLORS.gold}66`,
              },
              "&.Mui-focusVisible": {
                outline: `2px solid ${COLORS.cream}`,
                outlineOffset: 2,
              },
            }}
          >
            + Add Movie
          </PrimaryButton>
        </Stack>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      <Snackbar
        open={copiedOpen}
        autoHideDuration={3500}
        onClose={() => setCopiedOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setCopiedOpen(false)}
          severity="success"
          sx={{ backgroundColor: COLORS.black, color: COLORS.gold }}
        >
          Private watchlist link copied to clipboard!
          <CustomLink
            href="#view-shared"
            onClick={handleViewSharedPage}
            sx={styles.snackbarLink}
          >
            View page →
          </CustomLink>
        </Alert>
      </Snackbar>
    </Stack>
  );
}
