import { Box, Button, Stack } from "@mui/material";
import { COLORS, FONTS } from "../theme";

export function NavigationMenu({ items, activeView, onViewChange }) {
  return (
    <Box
      component="nav"
      aria-label="Main navigation"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        bgcolor: COLORS.black,
        borderBottom: `1px solid ${COLORS.taupe}33`,
      }}
    >
      <Stack
        direction="row"
        sx={{
          flexWrap: "wrap",
        }}
      >
        {items.map(({ id, label, count }) => {
          const isActive = id === activeView;

          return (
            <Button
              key={id}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => onViewChange(id)}
              sx={{
                flex: "1 1 auto",
                minWidth: 0,
                minHeight: 52,
                px: 1,
                fontSize: { xs: "15px", sm: "17px" },
                fontWeight: FONTS.weights.bold,
                color: isActive ? COLORS.gold : COLORS.cream,
                borderRadius: 0,
                borderBottom: "3px solid",
                borderColor: isActive ? COLORS.gold : "transparent",
                "&.Mui-focusVisible": {
                  outline: `2px solid ${COLORS.gold}`,
                  outlineOffset: -2,
                },
              }}
            >
              {label}
              {count !== undefined && (
                <Box
                  component="span"
                  sx={{
                    ml: 1,
                    px: 0.875,
                    minWidth: 22,
                    lineHeight: "22px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    textAlign: "center",
                    color: isActive ? COLORS.black : COLORS.taupe,
                    backgroundColor: isActive ? COLORS.gold : `${COLORS.taupe}22`,
                  }}
                >
                  {count}
                </Box>
              )}
            </Button>
          );
        })}
      </Stack>
    </Box>
  );
}
