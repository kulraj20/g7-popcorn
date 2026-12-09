export const COLORS = {
  black: "#101012",
  red: "#D94A4A",
  gold: "#C9A45C",
  cream: "#F5F0E8",
  darkGray: "#242327",
  taupe: "#A8A398",
};

export const FONTS = {
  family: 'Calibri, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  weights: {
    regular: 400,
    bold: 700,
  },
};

export const palette = {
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
};

export const typography = {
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
};
