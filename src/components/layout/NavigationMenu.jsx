import { Box, Button, Stack } from "@mui/material";
import { COLORS, FONTS } from "../theme";

// Single-digit counts fit beside the labels on a ~400px phone; from two
// digits the three tabs no longer fit one row, so counts move under labels.
const STACK_COUNTS_FROM = 10;

export function NavigationMenu({ items, activeView, onViewChange }) {
  const stackCounts = items.some((item) => (item.count ?? 0) >= STACK_COUNTS_FROM);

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
                // Phones with large counts: count goes under the label so all
                // tabs still fit one row.
                flexDirection: stackCounts ? { xs: "column", sm: "row" } : "row",
                whiteSpace: "nowrap",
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
                    ml: stackCounts ? { xs: 0, sm: 1 } : 1,
                    mt: stackCounts ? { xs: 0.5, sm: 0 } : 0,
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
