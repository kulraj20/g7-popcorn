import { COLORS, FONTS } from "./tokens";

const darkSurface = {
  backgroundColor: COLORS.darkGray,
  border: `1px solid ${COLORS.taupe}66`,
  color: COLORS.cream,
};

export const components = {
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
      paper: { ...darkSurface, borderRadius: 8 },
    },
  },
  MuiMenu: {
    styleOverrides: {
      paper: { ...darkSurface, borderRadius: 6, minWidth: 140 },
    },
  },
  MuiMenuItem: {
    styleOverrides: {
      root: { fontSize: "14px" },
    },
    variants: [
      {
        props: { color: "error" },
        style: {
          margin: "4px",
          paddingInline: "12px",
          borderRadius: 4,
          border: `1px solid ${COLORS.red}66`,
          color: COLORS.red,
          backgroundColor: `${COLORS.red}24`,
          fontWeight: FONTS.weights.bold,
          "&:hover": { backgroundColor: `${COLORS.red}38` },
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
      label: { paddingInline: 12 },
      filledPrimary: {
        backgroundColor: COLORS.gold,
        color: COLORS.black,
        "&:hover": { backgroundColor: COLORS.gold },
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
      outlined: {
        minWidth: 112,
        minHeight: 38,
        paddingInline: 10,
        borderColor: `${COLORS.gold}99`,
        color: COLORS.gold,
        fontSize: "14px",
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
};
