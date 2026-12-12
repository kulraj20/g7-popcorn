import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import { COLORS, FONTS } from "../theme";
import { NormalButton, PrimaryButton } from "../ui/Buttons";
import { CustomTextField } from "../ui/CustomInputs";

const initialFormState = {
  title: "",
  description: "",
  genre: "",
  runtime: "",
  recommendedBy: "",
  status: "Want to Watch",
  rating: "",
};

const genreOptions = [
  "Action",
  "Comedy",
  "Drama",
  "Romance",
  "Sci-Fi",
  "Horror",
  "Thriller",
  "Serial",
];

const statusOptions = ["Want to Watch", "Watching", "Watched"];
const ratingOptions = [1, 2, 3, 4, 5];
const styles = {
  dialogPaper: {
    backgroundColor: COLORS.darkGray,
    border: `1px solid ${COLORS.taupe}99`,
    borderRadius: "10px",
    width: "min(620px, calc(100% - 32px))",
    maxHeight: "calc(100dvh - 32px)",
    m: 0,
    boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55)",
  },
  title: {
    flex: "0 0 auto",
    px: { xs: 2.25, sm: 3 },
    pt: { xs: 2, sm: 2.25 },
    pb: { xs: 1.25, sm: 1.5 },
  },
  header: {
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  heading: {
    m: 0,
    color: COLORS.cream,
    fontSize: { xs: 26, sm: 28 },
    fontWeight: FONTS.weights.bold,
    lineHeight: 1.15,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 1,
    backgroundColor: COLORS.black,
    color: COLORS.cream,
    "&:hover": {
      backgroundColor: COLORS.red,
      color: COLORS.black,
    },
    "&.Mui-focusVisible": {
      outline: `2px solid ${COLORS.gold}`,
      outlineOffset: 2,
    },
  },
  content: {
    minHeight: 0,
    px: { xs: 2.25, sm: 3 },
    pb: { xs: 2, sm: 2.5 },
    overflowY: "auto",
    scrollbarWidth: "none",
    msOverflowStyle: "none",
    "&::-webkit-scrollbar": { display: "none" },
  },
  formFields: { pt: 0.25 },
  field: { minWidth: 0 },
  fieldLabel: {
    color: COLORS.taupe,
    fontSize: 16,
    fontWeight: FONTS.weights.bold,
  },
  required: { color: COLORS.gold },
  textField: {
    width: "100%",
    "& .MuiOutlinedInput-root": {
      borderRadius: "5px",
      backgroundColor: COLORS.black,
      color: COLORS.cream,
      fontSize: "16px",
      "& fieldset": { borderColor: `${COLORS.taupe}44` },
      "&:hover fieldset": { borderColor: COLORS.taupe },
      "&.Mui-focused fieldset": {
        borderColor: COLORS.gold,
        borderWidth: 1,
      },
      "&.MuiInputBase-multiline": {
        alignItems: "flex-start",
        padding: "8px 12px",
      },
    },
    "& .MuiOutlinedInput-root:not(.MuiInputBase-multiline)": {
      height: "52px",
    },
    "& .MuiOutlinedInput-input": { padding: "10px 12px" },
    "& .MuiOutlinedInput-inputMultiline": {
      alignSelf: "flex-start",
      padding: 0,
      textAlign: "left",
    },
    "& .MuiOutlinedInput-input::placeholder": {
      color: COLORS.taupe,
      opacity: 0.75,
    },
  },
  row: {
    display: "grid",
    gridTemplateColumns: { xs: "1fr", sm: "minmax(0, 1fr) minmax(0, 1fr)" },
    alignItems: "start",
    gap: { xs: 1.5, sm: 2 },
  },
  statusRatingRow: {
    gridTemplateColumns: {
      xs: "1fr",
      sm: "minmax(0, 1.4fr) minmax(0, 1fr)",
    },
  },
  movieDetailsRow: {
    gridTemplateColumns: {
      xs: "1fr",
      sm: "minmax(0, 0.7fr) minmax(0, 1.7fr)",
    },
  },
  choices: {
    display: "flex",
    flexWrap: "wrap",
    gap: 0.75,
  },
  choice: {
    position: "relative",
    display: "inline-flex",
    minHeight: 38,
    alignItems: "center",
    justifyContent: "center",
    px: 1.25,
    py: 0.75,
    border: `1px solid ${COLORS.taupe}44`,
    borderRadius: "999px",
    backgroundColor: "transparent",
    color: COLORS.taupe,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: FONTS.weights.bold,
    transition:
      "border-color 150ms ease, background-color 150ms ease, color 150ms ease",
    "& input": {
      position: "absolute",
      width: 1,
      height: 1,
      m: 0,
      p: 0,
      border: 0,
      opacity: 0,
      pointerEvents: "none",
    },
    "&:hover": {
      borderColor: COLORS.gold,
      color: COLORS.cream,
    },
    "&:has(input:checked)": {
      borderColor: COLORS.gold,
      backgroundColor: COLORS.gold,
      color: COLORS.black,
    },
    "&:has(input:focus-visible)": {
      outline: `2px solid ${COLORS.gold}`,
      outlineOffset: 2,
    },
  },
  statusGroup: {
    position: "relative",
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 0,
    p: "3px",
    border: `1px solid ${COLORS.taupe}44`,
    borderRadius: "9px",
    backgroundColor: COLORS.black,
  },
  statusIndicator: {
    position: "absolute",
    top: 3,
    bottom: 3,
    left: 3,
    width: "calc((100% - 6px) / 3)",
    borderRadius: "6px",
    backgroundColor: COLORS.gold,
    pointerEvents: "none",
    transition: "transform 180ms ease",
    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
  },
  statusChoice: {
    zIndex: 1,
    minWidth: 0,
    minHeight: 36,
    px: 0.75,
    py: 0.625,
    borderColor: "transparent",
    borderRadius: "6px",
    backgroundColor: "transparent",
    color: COLORS.taupe,
    "&:hover": {
      borderColor: "transparent",
      color: COLORS.cream,
    },
    "&:has(input:checked)": {
      borderColor: "transparent",
      backgroundColor: "transparent",
      color: COLORS.black,
    },
  },
  rating: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 0.5,
  },
  ratingStar: {
    position: "relative",
    display: "grid",
    width: 28,
    height: 30,
    placeItems: "center",
    border: 0,
    backgroundColor: "transparent",
    cursor: "pointer",
    fontSize: 26,
    lineHeight: 1,
    transition: "color 150ms ease, opacity 150ms ease",
    "& input": {
      position: "absolute",
      width: 1,
      height: 1,
      m: 0,
      p: 0,
      border: 0,
      opacity: 0,
      pointerEvents: "none",
    },
    "&:has(input:focus-visible)": {
      outline: `2px solid ${COLORS.gold}`,
      outlineOffset: 2,
    },
  },
  ratingFooter: {
    position: "relative",
    display: "flex",
    minHeight: 18,
    alignItems: "center",
  },
  ratingHint: {
    minHeight: 12,
    color: COLORS.taupe,
    fontSize: 12,
    lineHeight: 1.2,
    whiteSpace: "nowrap",
  },
  clearRating: {
    position: "absolute",
    left: 0,
    minHeight: 18,
    px: 0.5,
    py: 0,
    border: 0,
    background: "none",
    color: COLORS.taupe,
    cursor: "pointer",
    font: "inherit",
    fontSize: 12,
    lineHeight: "12px",
    "&:hover": { color: COLORS.gold },
    "&:disabled": { cursor: "default" },
  },
  actions: {
    justifyContent: "center",
    pt: 0.25,
    "@media (max-width: 600px)": { flexWrap: "wrap" },
    "@media (max-width: 420px)": {
      flexDirection: "row",
      justifyContent: "center",
      "& .MuiButton-root": { width: "auto" },
    },
  },
  cancelButton: {
    minHeight: 40,
    px: 1.75,
    py: 0.75,
    borderRadius: "5px",
    backgroundColor: "transparent",
    color: COLORS.cream,
    borderColor: COLORS.taupe,
    fontWeight: FONTS.weights.bold,
    "& .MuiTypography-root": {
      fontSize: 14,
      fontWeight: FONTS.weights.bold,
    },
    "&:hover": {
      backgroundColor: COLORS.black,
      borderColor: COLORS.gold,
    },
  },
  submitButton: {
    minWidth: 180,
    minHeight: 48,
    px: 2.5,
    py: 1,
    borderRadius: "10px",
    backgroundColor: COLORS.gold,
    color: COLORS.black,
    borderColor: COLORS.gold,
    fontWeight: FONTS.weights.bold,
    boxShadow: `0 2px 8px ${COLORS.gold}55`,
    "& .MuiTypography-root": {
      fontSize: 16,
      fontWeight: FONTS.weights.bold,
    },
    "& .MuiButton-startIcon": {
      ml: 0,
      mr: 0,
    },
    "&:hover": {
      backgroundColor: "#D8B66C",
      borderColor: "#D8B66C",
      boxShadow: `0 3px 10px ${COLORS.gold}66`,
    },
  },
};

function FormField({ label, htmlFor, required = false, children }) {
  return (
    <Stack spacing={0.75} sx={styles.field}>
      <Typography
        component={htmlFor ? "label" : "span"}
        {...(htmlFor ? { htmlFor } : {})}
        sx={styles.fieldLabel}
      >
        {label}
        {required && (
          <Box component="span" aria-hidden="true" sx={styles.required}>
            {" "}
            *
          </Box>
        )}
      </Typography>
      {children}
    </Stack>
  );
}

const AddMovieForm = ({ todo = null, onClose, onSave }) => {
  const [formData, setFormData] = useState(() =>
    todo
      ? {
          title: todo.title || "",
          description: todo.description || "",
          genre: todo.genre || "",
          runtime: todo.runtime || "",
          recommendedBy: todo.recommendedBy || "",
          status: todo.status || "Want to Watch",
          rating: todo.rating ?? "",
        }
      : initialFormState,
  );
  const [hoverRating, setHoverRating] = useState(0);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (!successMessage) {
      return undefined;
    }

    const closeTimer = setTimeout(onClose, 1200);
    return () => clearTimeout(closeTimer);
  }, [successMessage, onClose]);

  const isRatingDisabled = formData.status !== "Watched";
  const activeRating = hoverRating || Number(formData.rating) || 0;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const title = formData.title.trim();
    const description = formData.description.trim();

    if (!title) {
      setError("Enter a movie title.");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");

      if (typeof onSave === "function") {
        await onSave({
          ...formData,
          title,
          description,
          genre: formData.genre.trim(),
          runtime: String(formData.runtime).trim(),
          recommendedBy: formData.recommendedBy.trim(),
          rating: formData.rating ? Number(formData.rating) : 0,
        });
        setSuccessMessage(todo ? "Movie updated" : "Movie added");
      }
    } catch (err) {
      setError(err?.message || "Unable to save this movie.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open
      onClose={(event, reason) => {
        if (reason !== "backdropClick") {
          onClose();
        }
      }}
      fullWidth
      maxWidth={false}
      slotProps={{
        paper: { sx: styles.dialogPaper },
      }}
    >
      <DialogTitle sx={styles.title}>
        <Stack direction="row" sx={styles.header}>
          <Stack>
            <Typography variant="h2" sx={styles.heading}>
              {todo ? "Edit movie" : "Add movie to watchlist"}
            </Typography>
          </Stack>
          <IconButton
            onClick={onClose}
            aria-label="Close form"
            sx={styles.closeButton}
          >
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent sx={styles.content}>
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2} sx={styles.formFields}>
            <FormField label="Movie title" htmlFor="movie-title" required>
              <CustomTextField
                id="movie-title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="What do you want to watch?"
                required
                sx={styles.textField}
              />
            </FormField>

            <FormField label="Genre">
              <Box sx={styles.choices} role="radiogroup" aria-label="Genre">
                {formData.genre && !genreOptions.includes(formData.genre) && (
                  <Box
                    component="label"
                    key={formData.genre}
                    sx={styles.choice}
                  >
                    <input
                      type="radio"
                      name="genre"
                      value={formData.genre}
                      checked
                      onChange={handleChange}
                    />
                    <span>{formData.genre}</span>
                  </Box>
                )}
                {genreOptions.map((genre) => {
                  const inputId = `movie-genre-${genre
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")}`;

                  return (
                    <Box
                      component="label"
                      htmlFor={inputId}
                      key={genre}
                      sx={styles.choice}
                    >
                      <input
                        id={inputId}
                        type="radio"
                        name="genre"
                        value={genre}
                        checked={formData.genre === genre}
                        onChange={handleChange}
                      />
                      <span>{genre}</span>
                    </Box>
                  );
                })}
              </Box>
            </FormField>

            <Box sx={{ ...styles.row, ...styles.statusRatingRow }}>
              <FormField label="Status" required>
                <Box
                  sx={styles.statusGroup}
                  role="radiogroup"
                  aria-label="Status"
                >
                  <Box
                    aria-hidden="true"
                    sx={{
                      ...styles.statusIndicator,
                      transform: `translateX(${
                        Math.max(statusOptions.indexOf(formData.status), 0) *
                        100
                      }%)`,
                    }}
                  />
                  {statusOptions.map((status) => {
                    const inputId = `movie-status-${status
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`;

                    return (
                      <Box
                        component="label"
                        htmlFor={inputId}
                        key={status}
                        sx={{ ...styles.choice, ...styles.statusChoice }}
                      >
                        <input
                          id={inputId}
                          type="radio"
                          name="status"
                          value={status}
                          checked={formData.status === status}
                          onChange={handleChange}
                          required
                        />
                        <span>{status}</span>
                      </Box>
                    );
                  })}
                </Box>
              </FormField>

              <FormField label="Your rating">
                <Box
                  sx={styles.rating}
                  role="radiogroup"
                  aria-label="Your rating"
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {ratingOptions.map((rating) => {
                    const inputId = `movie-rating-${rating}`;

                    return (
                      <Box
                        component="label"
                        htmlFor={inputId}
                        key={rating}
                        sx={{
                          ...styles.ratingStar,
                          color:
                            rating <= activeRating ? COLORS.gold : COLORS.taupe,
                          cursor: isRatingDisabled ? "not-allowed" : "pointer",
                          opacity: isRatingDisabled ? 0.55 : 1,
                        }}
                        onMouseEnter={() =>
                          !isRatingDisabled && setHoverRating(rating)
                        }
                      >
                        <input
                          id={inputId}
                          type="radio"
                          name="rating"
                          value={rating}
                          checked={Number(formData.rating) === rating}
                          onChange={handleChange}
                          disabled={isRatingDisabled}
                        />
                        <Box component="span" aria-hidden="true">
                          {rating <= activeRating ? "★" : "☆"}
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
                <Box sx={styles.ratingFooter}>
                  <Typography
                    component="span"
                    aria-hidden={!isRatingDisabled}
                    sx={{
                      ...styles.ratingHint,
                      visibility: isRatingDisabled ? "visible" : "hidden",
                    }}
                  >
                    Available when status is Watched
                  </Typography>
                  <Box
                    component="button"
                    type="button"
                    sx={{
                      ...styles.clearRating,
                      visibility:
                        formData.rating && !isRatingDisabled
                          ? "visible"
                          : "hidden",
                    }}
                    onClick={() =>
                      handleChange({
                        target: { name: "rating", value: "" },
                      })
                    }
                    disabled={!formData.rating || isRatingDisabled}
                    aria-hidden={!formData.rating || isRatingDisabled}
                  >
                    Clear
                  </Box>
                </Box>
              </FormField>
            </Box>

            <FormField label="Description / note" htmlFor="movie-description">
              <CustomTextField
                id="movie-description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Where did you hear about it? Anything to remember?"
                multiline
                minRows={1}
                maxRows={3}
                sx={styles.textField}
              />
            </FormField>

            <Box sx={{ ...styles.row, ...styles.movieDetailsRow }}>
              <FormField label="Runtime" htmlFor="movie-runtime">
                <CustomTextField
                  id="movie-runtime"
                  name="runtime"
                  type="number"
                  value={formData.runtime}
                  onChange={handleChange}
                  placeholder="e.g. 120 min"
                  sx={styles.textField}
                />
              </FormField>

              <FormField label="Recommended by" htmlFor="movie-recommended-by">
                <CustomTextField
                  id="movie-recommended-by"
                  name="recommendedBy"
                  value={formData.recommendedBy}
                  onChange={handleChange}
                  placeholder="e.g. Maria or a friend"
                  sx={styles.textField}
                />
              </FormField>
            </Box>

            {error && <Alert severity="error">{error}</Alert>}
            {successMessage && (
              <Alert severity="success">{successMessage}</Alert>
            )}

            <Stack direction="row" spacing={2} sx={styles.actions}>
              <NormalButton
                type="button"
                onClick={onClose}
                sx={styles.cancelButton}
              >
                Cancel
              </NormalButton>
              <PrimaryButton
                type="submit"
                disabled={isSubmitting || Boolean(successMessage)}
                startIcon={!todo ? <AddIcon /> : undefined}
                sx={styles.submitButton}
              >
                {isSubmitting ? "Saving..." : todo ? "Save Movie" : "Add movie"}
              </PrimaryButton>
            </Stack>
          </Stack>
        </Box>
      </DialogContent>
    </Dialog>
  );
};
export default AddMovieForm;
