import AppBar from "@mui/material/AppBar";
import { Menu, MenuItem } from "@mui/material";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import { Avatar, Box,  Chip,  IconButton,  styled, Tooltip, useMediaQuery } from "@mui/material";
import logo from "/techneutron_logo.png";
import { FaGlobe } from "react-icons/fa";
import SideDashboardBar from "../../Organisms/SideDashboardBar/SideDashboardBar";
import { useState } from "react";
import GroupButtons from "../../Molecules/GroupButtons/GroupButtons";
import Heading from "../../Atoms/Heading/Heading";

const CustomAppBar = styled(AppBar)({
  backgroundColor: "#318CE7",
  boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.05)",
  transition: "background-color 0.3s ease-in-out",
  fontFamily: "'Sofia-Pro', 'Campton', 'Helvetica', 'Arial', sans-serif"
});

const LogoImage = styled("img")({
  maxHeight: "60px",
  marginRight: "16px",
});

const ButtonWrapper = styled("div")({
  marginLeft: "auto",
});

const StyledButton = styled(Button)({
  marginLeft: "8px",
  padding: "10px 20px",
  backgroundColor: "#efefef",
  color: "black",
  borderRadius: "5px",
  border: "none",
  transition: "background-color 0.3s ease-in-out, color 0.3s ease-in-out",
  "&:hover": {
    backgroundColor: "#1976d2",
    color: "white",
  },
});
 
export const TimerDisplay = styled("div")`
  font-size: 2.5em;
  margin: 30px 0;
  font-weight: bold;
  color: #1d3557;
  border: 2px solid #007bff;
  border-radius: 8px;
  padding: 7px 15px;
  width: fit-content;
  background-color: #f1f3f5;
  z-index: 1000;
  position: relative;

  @media (min-width: 600px) {
        font-size: 0.7em;
        margin: 20px 0;
        margin-right: 0.3em;
  }

  @media (min-width: 1024px) {
        font-size: 0.7em;
        margin: 20px 0;
        margin-right: 0.3em;
  }
`;

const settings = ['Profile', 'Account', 'Logout'];

function DashboardHeader() {
  const [time, setTime] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [checinTime, setChcekInTime] = useState<number>()
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);

  const isSmallScreen = useMediaQuery('(max-width:768px)');

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

   const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const formatTime = (seconds: number) => {
    const hours = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    return `${hours}:${minutes}:${secs}`;
  };

  return (
    <>
      <CustomAppBar>
        <Toolbar>
          <a>
            <LogoImage src={logo} alt="Logo" />
          </a>

          <ButtonWrapper sx={{ display: "flex", alignItems: "center" }}>
            <Box sx={{ paddingRight: '5px' }}>
              <IconButton>
                <FaGlobe size={24} style={{   color: "white",   animation: "rotate 2s linear infinite", }}/>
                <span style={{ color: "white", fontSize: "16px", padding: "2px" }}> EN</span>
              </IconButton>
            </Box>

            {isSmallScreen && isLoggedIn? 
               <SideDashboardBar/>
             : 
             isLoggedIn ? (
               <Box sx={{ flexGrow: 0, display: 'flex', alignItems: 'center' }}>
                 <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                     <TimerDisplay style={{ fontSize: '15px', height: 'min-content' }}>
                       {formatTime((checinTime ?? 0) > time ? (checinTime ?? 0) : time)}
                     </TimerDisplay>
                    <GroupButtons />
                    <Tooltip title="Open settings" style={{ backgroundColor: '#ffffff', color: 'black' }}>
                       <Chip onClick={handleOpenUserMenu} avatar={<Avatar>CP</Avatar>} label="HR" />
                     </Tooltip>
                  </div>
                  <div>
                     <Menu open={Boolean(anchorElUser)}  
                      sx={{ mt: '45px' }}
                      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                      onClose={handleCloseUserMenu}
                     >  
                     {settings.map((setting)=> (
                      <MenuItem key={setting}>
                          <Heading typeHeading="inherit" label={setting}/>
                      </MenuItem>
                      ))}
                     </Menu>
                  </div>
               </Box>
             ) : 
               <StyledButton>Sign In</StyledButton>
            }    </ButtonWrapper>
        </Toolbar>
      </CustomAppBar>
    </>
  );
}
export default DashboardHeader;
