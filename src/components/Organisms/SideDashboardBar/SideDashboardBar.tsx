import { Box, Drawer, IconButton, List, ListItem } from "@mui/material";
import Heading from "../../Atoms/Heading/Heading";
import { useState } from "react";
import MenuIcon from '@mui/icons-material/Menu';
import ProfileDropDown from "../../Molecules/ProfileDropDown/ProfileDropDown";

const DashboardLinkPages: string[] = [
    "Dahboard",
    "Payment Slip",
    "Employee",
    "Recruitment",
    "Appraisal Form",
    "Projects",
    "Evaluation",
    "OnBoarding",
    "OnBoarding Details",
    "Careers",
    "LinkendIn POC",
    "Profile",
    "Account",
]

function SideDashboardBar() {
    const [drawerOpen, setDrawerOpen] = useState(false);

    const handleDrawerToggle = () => {
        setDrawerOpen(!drawerOpen);
    };
  return (
    <>
      <IconButton
        className="ignore-click-outside"
        color="inherit"
        aria-label="open drawer"
        onClick={handleDrawerToggle}
        edge="start"
      >
        <MenuIcon style={{ color: "black" }} />
      </IconButton>

      <Drawer anchor="right" open={drawerOpen} onClose={handleDrawerToggle}>
        <Box sx={{   width: 250,   padding: 2,   display: "flex",   flexDirection: "column",   justifyContent: "space-between", }}>
          <List component="nav" sx={{ flexGrow: 1 }} >
            {DashboardLinkPages.map((itemPages) => {
              return (
                <>
                  <ListItem>
                    <Heading typeHeading="inherit" label={itemPages} />
                  </ListItem>
                </>
              );
            })}
          </List>
            <ProfileDropDown />  
            <Box sx={{ textAlign: 'center', paddingBottom: 2 }}>
              <span style={{
                padding: '8px 16px',
                borderRadius: '8px',
                display: 'inline-block',
              }}>Techneutron360</span>
            </Box>
        </Box>
      </Drawer>
    </>
  );
}
export default SideDashboardBar;
