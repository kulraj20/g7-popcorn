import {
  Card,
  CardContent,
  Stack,
  Typography,
  Rating,
  IconButton,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { COLORS, FONTS } from "../theme";
import { StatusChip } from "../ui/StatusChip";
import { ActionMenu } from "../ui/ActionMenu";

// Soft gold-tinted genre tag (same recipe as the theme's "dashed" chip):
// on-brand but quieter than StatusChip's solid gold, which stays as-is
// for other uses.
const genreTagSx = {
  // 24px = one line of caption text (17px × 1.4), so the tag sits in the
  // grey details line without making it taller.
  height: 24,
  backgroundColor: `${COLORS.gold}1F`,
  border: `1px solid ${COLORS.gold}55`,
  "& .MuiTypography-root": { textTransform: "none" },
};

const menuIconSx = { mr: 1.25, color: COLORS.taupe };

export const MovieCard = ({
  movie,
  title: titleProp,
  genre: genreProp,
  status: statusProp,
  description: descriptionProp,
  runtime: runtimeProp,
  recommendedBy: recommendedByProp,
  rating: ratingProp,
  onRatingChange,
  readOnlyRating = false,
  onEdit,
  onDelete,
  editLabel = "Edit",
  deleteLabel = "Delete",
  moveOptions = [],
  onMoveChange,
  sx,
}) => {
  const title = movie?.title ?? titleProp;
  const genre = movie?.genre ?? genreProp;
  const status = movie?.status ?? statusProp;
  const description = movie?.description ?? descriptionProp;
  const runtime = movie?.runtime ?? runtimeProp;
  const recommendedBy = movie?.recommendedBy ?? recommendedByProp;
  const rating = movie?.rating ?? ratingProp ?? 0;
  const runtimeLabel = runtime
    ? `Runtime: ${
        /\s*(min|minutes?)$/i.test(String(runtime))
          ? runtime
          : `${runtime} min`
      }`
    : null;
  const movieDetails = [
    runtimeLabel,
    recommendedBy && `Recommended by: ${recommendedBy}`,
  ].filter(Boolean);

  const moveMenuItems = moveOptions.map((opt) => {
    const label = typeof opt === "string" ? opt : opt.label;
    const value = typeof opt === "string" ? opt : opt.value;
    return {
      label: `Move to ${label}`,
      icon: <ArrowForwardIcon fontSize="small" sx={menuIconSx} />,
      onClick: () => onMoveChange?.(value),
    };
  });

  const actionItems = [
    onEdit && {
      label: editLabel,
      icon: <EditOutlinedIcon fontSize="small" sx={menuIconSx} />,
      onClick: () => onEdit(),
    },
    ...moveMenuItems,
  ].filter(Boolean);

  // Edit and Move first, then Delete set apart by a divider.
  const menuItems = onDelete
    ? [
        ...actionItems.map((item, i) =>
          i === actionItems.length - 1 ? { ...item, divider: true } : item,
        ),
        {
          label: deleteLabel,
          color: "error",
          icon: <DeleteOutlineIcon fontSize="small" sx={{ mr: 1.25 }} />,
          onClick: () => onDelete(),
        },
      ]
    : actionItems;

  return (
    <Card sx={{ width: "100%", ...sx }}>
      <CardContent
        sx={{
          p: { xs: 2, md: 2.25 },
          "&:last-child": { pb: { xs: 2, md: 2.25 } },
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Stack spacing={1} sx={{ flex: 1, minWidth: 0 }}>
            <Stack
              direction="row"
              useFlexGap
              spacing={1}
              sx={{ flexWrap: "wrap", alignItems: "center" }}
            >
              <Typography
                variant="body1"
                title={title}
                className="clamp-2"
                sx={{ fontWeight: FONTS.weights.bold }}
              >
                {title}
              </Typography>

              {status === "Watched" && rating > 0 && (
                <Rating
                  value={rating}
                  precision={0.5}
                  readOnly={readOnlyRating}
                  onChange={(_, val) => onRatingChange?.(val)}
                  icon={<StarIcon color="primary" fontSize="small" />}
                  emptyIcon={
                    <StarBorderIcon
                      sx={{ color: COLORS.taupe }}
                      fontSize="small"
                    />
                  }
                />
              )}
            </Stack>

            {description && (
              <Typography variant="caption" className="clamp-2">
                {description}
              </Typography>
            )}

            {/* The genre tag leads the details line, so it sits at the same
                spot on every card instead of following the title's length. */}
            {(genre || movieDetails.length > 0) && (
              <Stack
                direction="row"
                useFlexGap
                spacing={1}
                // "baseline" lines up the bottom of the tag's text with the
                // bottom of the grey text, so the words read as one line.
                sx={{ flexWrap: "wrap", alignItems: "baseline" }}
              >
                {genre && (
                  <StatusChip
                    label={genre}
                    textColor={COLORS.gold}
                    sx={genreTagSx}
                  />
                )}
                {movieDetails.length > 0 && (
                  <Typography variant="caption" sx={{ color: COLORS.taupe }}>
                    {movieDetails.join(" · ")}
                  </Typography>
                )}
              </Stack>
            )}
          </Stack>

          {menuItems.length > 0 && (
            <ActionMenu
              paperSx={{ mt: 0.75, minWidth: 200 }}
              items={menuItems}
              renderTrigger={(props) => (
                <IconButton
                  {...props}
                  size="small"
                  aria-label={`More actions for ${title}`}
                  sx={{ flexShrink: 0, color: COLORS.taupe, mr: -0.5 }}
                >
                  <MoreHorizIcon />
                </IconButton>
              )}
            />
          )}
        </Stack>
      </CardContent>
    </Card>
  );
};
