import { useId, useState } from "react";
import { Menu, MenuItem } from "@mui/material";

export function ActionMenu({ renderTrigger, items, paperSx }) {
  const menuId = useId();
  const [anchorEl, setAnchorEl] = useState(null);
  const isOpen = Boolean(anchorEl);

  const handleClose = () => setAnchorEl(null);

  return (
    <>
      {renderTrigger({
        onClick: (event) => setAnchorEl(event.currentTarget),
        "aria-haspopup": "menu",
        "aria-expanded": isOpen,
        "aria-controls": isOpen ? menuId : undefined,
      })}
      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={isOpen}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={paperSx ? { paper: { sx: paperSx } } : undefined}
      >
        {items.map((item) => (
          <MenuItem
            key={item.label}
            color={item.color}
            divider={item.divider}
            onClick={() => {
              handleClose();
              item.onClick();
            }}
          >
            {item.icon}
            {item.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
