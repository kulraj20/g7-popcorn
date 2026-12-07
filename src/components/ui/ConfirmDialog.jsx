import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import { DeleteButton, NormalButton } from "../ui/Buttons";

const dialogButtonSx = {
  px: 2,
  py: 0.5,
  "& .MuiTypography-root": { fontSize: "14px" },
};

export function ConfirmDialog({
  open,
  title,
  children,
  confirmLabel = "Delete",
  loadingLabel = "Deleting...",
  isLoading = false,
  onConfirm,
  onClose,
}) {
  return (
    <Dialog
      open={open}
      onClose={() => {
        if (!isLoading) onClose();
      }}
      fullWidth
      maxWidth="xs"
      aria-labelledby="confirm-dialog-title"
    >
      <DialogTitle id="confirm-dialog-title">{title}</DialogTitle>
      <DialogContent>
        <Typography variant="caption" color="text.secondary">
          {children}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <NormalButton
          onClick={onClose}
          disabled={isLoading}
          sx={dialogButtonSx}
        >
          Cancel
        </NormalButton>
        <DeleteButton
          onClick={onConfirm}
          disabled={isLoading}
          sx={dialogButtonSx}
        >
          {isLoading ? loadingLabel : confirmLabel}
        </DeleteButton>
      </DialogActions>
    </Dialog>
  );
}
