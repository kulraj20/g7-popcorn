import { createTheme } from "@mui/material/styles";

export const COLORS = {
  black: "#101012", // Primary dark surface
  red: "#D94A4A", // Danger / Accent chip & button
  gold: "#C9A45C", // Primary accent / Borders / Stars / Links
  cream: "#F5F0E8", // Light surface / Text / Input background
  darkGray: "#242327", // Card background / Secondary dark
  taupe: "#A8A398", // Muted text / Avatar background
};

export const FONTS = {
  family: 'Calibri, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  weights: {
    regular: 400,
    bold: 700,
  },
};

export const theme = createTheme({
  palette: {
    primary: {
      main: COLORS.gold,
      contrastText: COLORS.black,
    },
    error: {
      main: COLORS.red,
      contrastText: COLORS.cream,
    },
    background: {
      default: COLORS.darkGray,
      paper: COLORS.darkGray,
    },
    text: {
      primary: COLORS.cream,
      secondary: COLORS.taupe,
    },
  },
  typography: {
    fontFamily: FONTS.family,
    fontWeightRegular: FONTS.weights.regular,
    fontWeightBold: FONTS.weights.bold,
    h1: {
      fontFamily: FONTS.family,
      fontSize: "45px",
      fontWeight: FONTS.weights.bold,
      lineHeight: 1.2,
    },
    h2: {
      fontFamily: FONTS.family,
      fontSize: "28px",
      fontWeight: FONTS.weights.bold,
      lineHeight: 1.3,
    },
    body1: {
      fontFamily: FONTS.family,
      fontSize: "21px",
      fontWeight: FONTS.weights.regular,
      lineHeight: 1.4,
    },
    caption: {
      fontFamily: FONTS.family,
      fontSize: "17px",
      fontWeight: FONTS.weights.regular,
      lineHeight: 1.4,
    },
    button: {
      fontFamily: FONTS.family,
      fontSize: "21px",
      fontWeight: FONTS.weights.regular,
      textTransform: "none",
    },
  },
  shape: {
    borderRadius: 6,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: COLORS.darkGray,
          borderRadius: 8,
          border: `1px solid ${COLORS.taupe}33`,
          borderLeft: `3px solid ${COLORS.gold}`,
          transition: "border-color 160ms ease, transform 160ms ease",
          "&:hover": {
            borderColor: `${COLORS.gold}88`,
            transform: "translateY(-1px)",
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: COLORS.darkGray,
          border: `1px solid ${COLORS.taupe}66`,
          borderRadius: 8,
          color: COLORS.cream,
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: COLORS.darkGray,
          border: `1px solid ${COLORS.taupe}66`,
          borderRadius: 6,
          color: COLORS.cream,
          minWidth: 140,
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: "14px",
        },
      },
      variants: [
        {
          props: { color: "error" },
          style: {
            margin: "4px",
            paddingLeft: "12px",
            paddingRight: "12px",
            borderRadius: 4,
            border: `1px solid ${COLORS.red}66`,
            color: COLORS.red,
            backgroundColor: `${COLORS.red}24`,
            fontWeight: FONTS.weights.bold,
            "&:hover": {
              backgroundColor: `${COLORS.red}38`,
            },
          },
        },
      ],
    },
    MuiChip: {
      styleOverrides: {
        root: {
          height: 34,
          borderRadius: "999px",
          fontFamily: FONTS.family,
          fontWeight: FONTS.weights.bold,
        },
        label: {
          paddingLeft: 12,
          paddingRight: 12,
        },
        filledPrimary: {
          backgroundColor: COLORS.gold,
          color: COLORS.black,
          "&:hover": {
            backgroundColor: COLORS.gold,
          },
        },
        outlined: {
          borderColor: `${COLORS.taupe}88`,
          color: COLORS.cream,
          "&:hover": {
            borderColor: COLORS.gold,
            backgroundColor: `${COLORS.gold}18`,
          },
        },
      },
      variants: [
        {
          props: { variant: "dashed" },
          style: {
            border: `1px dashed ${COLORS.gold}99`,
            backgroundColor: `${COLORS.gold}12`,
            color: COLORS.gold,
            fontSize: "13px",
            "&:hover": {
              borderColor: COLORS.gold,
              backgroundColor: `${COLORS.gold}24`,
              color: COLORS.cream,
            },
          },
        },
      ],
    },
    MuiButton: {
      styleOverrides: {
        outlinedPrimary: {
          minWidth: 112,
          minHeight: 38,
          paddingInline: 10,
          borderColor: `${COLORS.gold}99`,
          fontSize: "12px",
          fontWeight: FONTS.weights.bold,
          whiteSpace: "nowrap",
          "&:hover": {
            borderColor: COLORS.gold,
            backgroundColor: `${COLORS.gold}18`,
          },
          "& .MuiButton-endIcon": { marginLeft: 4 },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          width: 38,
          height: 38,
          color: COLORS.cream,
          border: `1px solid ${COLORS.taupe}66`,
          borderRadius: 6,
          "&:hover": {
            color: COLORS.gold,
            borderColor: COLORS.gold,
            backgroundColor: `${COLORS.gold}12`,
          },
        },
      },
    },
    MuiTypography: {
      variants: [
        {
          props: { maxLines: 2 },
          style: {
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          },
        },
      ],
    },
  },
});
