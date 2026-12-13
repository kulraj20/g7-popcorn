import { Paper, Stack, Avatar, Typography } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import { COLORS, FONTS } from "../theme";
import { NormalButton } from "../ui/Buttons";

export const UserProfileCard = ({
  name,
  email,
  avatarUrl,
  onSignOut,
  signOutLabel = "Sign out",
  sx,
}) => (
  <Paper
    elevation={0}
    sx={{
      backgroundColor: COLORS.darkGray, // #242327[cite: 1, 2]
      borderRadius: 1.5,
      p: 2,
      width: 350,
      ...sx,
    }}
  >
    <Stack
      direction="row"
      sx={{ justifyContent: "space-between", alignItems: "center" }}
      spacing={2}
    >
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <Avatar
          src={avatarUrl}
          sx={{
            backgroundColor: COLORS.taupe, // #A8A398[cite: 1, 2]
            color: COLORS.cream, // #F5F0E8[cite: 1, 2]
            width: 44,
            height: 44,
          }}
        >
          {!avatarUrl && <PersonIcon />}
        </Avatar>
        <Stack>
          <Typography
            variant="body1"
            sx={{
              color: COLORS.cream,
              fontWeight: FONTS.weights.regular, // Calibri Regular 21px[cite: 3]
              lineHeight: 1.15,
            }}
          >
            {name}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: COLORS.taupe,
              fontWeight: FONTS.weights.regular, // Calibri Regular 17px[cite: 3]
              lineHeight: 1.2,
            }}
          >
            {email}
          </Typography>
        </Stack>
      </Stack>

      <NormalButton
        onClick={onSignOut}
        sx={{
          // Quiet secondary action: outlined, grey, small; it shouldn't
          // compete with the page's primary actions (e.g. Add Movie).
          py: 0.25,
          px: 1.75,
          minHeight: 36,
          backgroundColor: "transparent",
          color: COLORS.cream,
          borderColor: COLORS.taupe,
          "& .MuiTypography-root": { fontSize: "16px" },
          "&:hover": {
            backgroundColor: `${COLORS.cream}14`,
            color: COLORS.cream,
            borderColor: COLORS.cream,
          },
        }}
      >
        {signOutLabel}
      </NormalButton>
    </Stack>
  </Paper>
);
