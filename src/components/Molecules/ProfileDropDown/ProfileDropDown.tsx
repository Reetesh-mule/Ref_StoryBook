import { Menu, MenuItem } from "@mui/material";
import Heading from "../../Atoms/Heading/Heading";

const settings = ["Profile", "Account", "Logout"];

function ProfileDropDown() {
  return (
    <>
      {settings.map((setting) => (
        <MenuItem key={setting}>
          <Heading typeHeading="inherit" label={setting} />
        </MenuItem>
      ))}
    </>
  );
}
export default ProfileDropDown;
