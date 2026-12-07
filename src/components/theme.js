import { createTheme } from "@mui/material/styles";
import { COLORS, FONTS, palette, typography } from "./theme/tokens";
import { components } from "./theme/components";

export { COLORS, FONTS };

export const theme = createTheme({
  palette,
  typography,
  shape: { borderRadius: 6 },
  components,
});
