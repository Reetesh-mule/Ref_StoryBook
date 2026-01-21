import { Avatar, Box, Chip, Menu, MenuItem } from "@mui/material";
import { useState } from "react";


export interface UserMenuProps {
  menu : string[];
  userShortName? : string;
  userRole? : "HR" | "Employee" | "Admin" | "Super Admin";
  userNameStyle? : React.CSSProperties;
  menuItemStyle? :  React.CSSProperties;
}

const UserMenu = ({ 
  menu,
  userShortName = "CP",
  userRole = "HR",
  userNameStyle,
  menuItemStyle
}:UserMenuProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  return (
    <>
      <Box sx={{display : "flex", flexDirection: "column", justifyContent : "flex-end"}}>
        <Chip
        avatar={<Avatar>{userShortName}</Avatar>}
        label={userRole}
        onClick={(e) => setAnchorEl(e.currentTarget)}
        style={userNameStyle}
        />
        <Menu open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)} 
          sx={{position : "absolute", left: "940px", top: "0px"}}
        >
        {menu.map((item) => (
          <MenuItem key={item} style={menuItemStyle}>{item}</MenuItem>
        ))}
        </Menu>
      </Box>
    </>
  );
};

export default UserMenu;
