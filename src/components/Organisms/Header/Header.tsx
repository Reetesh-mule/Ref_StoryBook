import { Toolbar, Box } from "@mui/material";
import type { HeaderProps } from "./Header.types";
import Image from "../../Atoms/Images/Image";
import LanguageSwitcher from "../../Molecules/LanguageSwitcher/LanguageSwitcher";
import WorkTimer from "../../Molecules/WorkTimer/WorkTimer";
import UserMenu from "../../Molecules/UserMenu/UserMenu";
import Link from "../../Atoms/Link/Link";
import Button from "../../Atoms/Button/Button";

const Header: React.FC<HeaderProps> = ({
  headerStyle,
  logo,
  languageSwitcher,
  workTimer,
  navLinks,
  userMenu,
  buttons,
  navLinkStyle,
  navContainerStyle,
  buttonContainerStyle,
}) => {
  return (
    <Box sx={headerStyle}>
      <Toolbar style={{display : "flex", justifyContent :"space-between"}}>
        {logo && <Image src={logo.src} alt="" height={"40px"} style={{}}/>}

        <Box style={{display : "flex", justifyContent :"space-between"}}>
          {languageSwitcher && (
            <LanguageSwitcher  
            current= {languageSwitcher.current} 
            options= {languageSwitcher.options}
            languageNameStyle={{
              color : "white"
            }}
            globeIconStyle={{
              color : "white"
            }}
          />
          )}

          <Box sx={navContainerStyle}>
            {navLinks && (
            navLinks.map((link)=> {
              return(
                <Link href={link.href} label={link.label} style={navLinkStyle} />
              )
            })
          )}
          </Box>

          {workTimer && (<WorkTimer isCheckedIn={false} />)}

          {userMenu && (
            <UserMenu 
            menu={["Profile", "Account", "Logout"]}
            userNameStyle={{
            backgroundColor : "white",
            }}
          />
          )}


         <Box sx={buttonContainerStyle}>
             {buttons && (
            buttons.map((button)=> {
              return(
                <Button label={button.label} buttonStyle={button.buttonStyle}/>
              )
            })
          )}
         </Box>
        </Box>

      </Toolbar>
    </Box>
  );
};

export default Header;
