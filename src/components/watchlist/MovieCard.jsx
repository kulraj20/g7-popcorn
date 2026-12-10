import {
  Card,
  CardContent,
  Stack,
  Typography,
  Rating,
  Button,
  IconButton,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { COLORS, FONTS } from "../theme";
import { PrimaryButton } from "../ui/Buttons";
import { StatusChip } from "../ui/StatusChip";
import { ActionMenu } from "../ui/ActionMenu";

// Soft gold-tinted genre tag (same recipe as the theme's "dashed" chip):
// on-brand but quieter than StatusChip's solid gold, which stays as-is
// for other uses.
const genreTagSx = {
  backgroundColor: `${COLORS.gold}1F`,
  border: `1px solid ${COLORS.gold}55`,
  "& .MuiTypography-root": { textTransform: "none" },
};

const editBtnSx = {
  width: 96,
  minHeight: 38,
  px: 1.25,
  py: 0.25,
  "& .MuiTypography-root": { fontSize: "14px", fontWeight: FONTS.weights.bold },
};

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

  const moveMenuItems = moveOptions.map((opt) => ({
    label: typeof opt === "string" ? opt : opt.label,
    onClick: () => onMoveChange?.(typeof opt === "string" ? opt : opt.value),
  }));

  return (
    <Card sx={{ width: "100%", ...sx }}>
      <CardContent
        sx={{
          p: { xs: 2, md: 2.25 },
          "&:last-child": { pb: { xs: 2, md: 2.25 } },
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 1.5, md: 3 }}
        >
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
                sx={{
                  fontWeight: FONTS.weights.bold,
                  maxWidth: { xs: "100%", sm: "65%" },
                }}
              >
                {title}
              </Typography>

              {genre && (
                <StatusChip
                  label={genre}
                  textColor={COLORS.gold}
                  sx={genreTagSx}
                />
              )}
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

            {movieDetails.length > 0 && (
              <Typography variant="caption" sx={{ color: COLORS.taupe }}>
                {movieDetails.join(" · ")}
              </Typography>
            )}
          </Stack>

          <Stack
            direction="row"
            useFlexGap
            sx={{
              flexWrap: "wrap",
              alignItems: "flex-start",
              gap: 1.5,
              width: { xs: "100%", md: 320 },
              flexShrink: 0,
              borderTop: { xs: `1px solid ${COLORS.taupe}33`, md: "none" },
              borderLeft: { xs: "none", md: `1px solid ${COLORS.taupe}33` },
              pt: { xs: 1.5, md: 0 },
              pl: { xs: 0, md: 2.5 },
            }}
          >
            {moveMenuItems.length > 0 && (
              <ActionMenu
                items={moveMenuItems}
                renderTrigger={(props) => (
                  <Button
                    {...props}
                    variant="outlined"
                    endIcon={<ExpandMoreIcon />}
                  >
                    Move to
                  </Button>
                )}
              />
            )}

            <PrimaryButton onClick={onEdit} sx={editBtnSx}>
              {editLabel}
            </PrimaryButton>

            <ActionMenu
              paperSx={{ mt: 0.75 }}
              items={[
                {
                  label: deleteLabel,
                  color: "error",
                  icon: <DeleteOutlineIcon fontSize="small" sx={{ mr: 1 }} />,
                  onClick: () => onDelete?.(),
                },
              ]}
              renderTrigger={(props) => (
                <IconButton {...props} aria-label={`More actions for ${title}`}>
                  <MoreHorizIcon />
                </IconButton>
              )}
            />
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};
