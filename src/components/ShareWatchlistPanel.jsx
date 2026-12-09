import { useState, useEffect } from "react";
import { Paper, Stack, Typography, Snackbar, Alert, Box } from "@mui/material";
import { COLORS, FONTS } from "./theme";
import { NormalButton, PrimaryButton } from "./ui/Buttons";
import { CustomLink } from "./ui/CustomLink";
import { getOrCreateSharedLink } from "../services/sharingService";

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

  return (
    <Paper
      elevation={0}
      sx={{
        backgroundColor: COLORS.darkGray,
        border: `1px solid ${COLORS.taupe}44`,
        borderRadius: 2,
        p: { xs: 2.5, md: 3.5 },
        width: "100%",
        textAlign: "left",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
          rowGap: 3,
          columnGap: 4,
          alignItems: "center",
        }}
      >
        <Stack spacing={1}>
          <Typography
            variant="caption"
            sx={{ color: COLORS.gold, textTransform: "uppercase" }}
          >
            Dashboard
          </Typography>
          <Typography
            variant="h1"
            sx={{
              color: COLORS.cream,
              fontWeight: FONTS.weights.bold,
              fontSize: { xs: "30px", md: "38px" },
              lineHeight: 1.15,
            }}
          >
            What are you watching next?
          </Typography>
          <Typography variant="caption" sx={{ color: COLORS.taupe }}>
            Keep the good recommendations close.
          </Typography>
          <Box sx={{ pt: 0.5 }}>
            <CustomLink href="#view-shared" onClick={handleViewSharedPage}>
              View shared page →
            </CustomLink>
          </Box>
        </Stack>

        <Stack
          spacing={1.5}
          sx={{
            minWidth: { xs: "100%", md: 210 },
            width: { xs: "100%", md: "fit-content" },
            maxWidth: { xs: "none", md: 280 },
            justifySelf: "center",
          }}
        >
          <PrimaryButton
            onClick={onAddMovieClick}
            sx={{
              width: "100%",
              minHeight: 48,
              px: { xs: 2, md: 2.5 },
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
          <NormalButton
            onClick={handleCopyShareLink}
            disabled={loading}
            sx={{
              minHeight: 40,
              backgroundColor: "transparent",
              color: COLORS.taupe,
              borderColor: `${COLORS.taupe}88`,
              "&:hover": {
                backgroundColor: `${COLORS.taupe}12`,
                color: COLORS.cream,
                borderColor: COLORS.cream,
              },
            }}
          >
            {loading ? "Generating..." : "Share Watchlist"}
          </NormalButton>
        </Stack>
        <Box
          sx={{
            border: `1.5px dashed ${COLORS.taupe}88`,
            borderRadius: 2,
            p: 2,
            backgroundColor: COLORS.black,
          }}
        >
          <Stack
            spacing={1}
            sx={{ alignItems: "center", textAlign: "center", width: "100%" }}
          >
            <Typography
              variant="caption"
              sx={{
                color: COLORS.gold,
                fontWeight: FONTS.weights.bold,
                width: "100%",
              }}
            >
              Your Next Watchlist
            </Typography>
            {nextMovies.length > 0 ? (
              <Stack spacing={0.75}>
                {nextMovies.map((movie, index) => (
                  <Typography
                    key={movie.id}
                    variant="caption"
                    sx={{ color: COLORS.cream, width: "100%" }}
                  >
                    {`${index === 0 ? "Up next" : "Then"}: ${movie.title}${movie.genre ? ` (${movie.genre})` : ""}`}
                  </Typography>
                ))}
              </Stack>
            ) : (
              <Typography
                variant="caption"
                sx={{ color: COLORS.cream, width: "100%" }}
              >
                You don't have any movie to watch at the moment.
              </Typography>
            )}
            <Box sx={{ pt: 0.5, width: "100%" }}>
              <CustomLink
                href="#watchlist-board"
                onClick={handleGoToWatchlistClick}
              >
                Go to Watchlist
              </CustomLink>
            </Box>
          </Stack>
        </Box>
      </Box>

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
        </Alert>
      </Snackbar>
    </Paper>
  );
}
