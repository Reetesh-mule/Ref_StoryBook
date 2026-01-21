import { Menu, MenuItem, IconButton, Typography, Box } from "@mui/material";
import { FaGlobe } from "react-icons/fa";
import { useState } from "react";

export interface LanguageOption{
  shortLanguageName : string;
  fullLanguageName : string;
}

export interface LanguageSwitcherProps {
  current: string;
  options: LanguageOption[];
  onChange?: (language: string) => void;
  size?: "small" | "medium";
  disabled?: boolean;
  languageSwitcherStyle? : object;
  globeIconStyle? : object;
  languageNameStyle? : object;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  current,
  options,
  onChange,
  size = "medium",
  disabled = false,
  languageSwitcherStyle,
  globeIconStyle,
  languageNameStyle
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const openMenu = (event: React.MouseEvent<HTMLElement>) => {
    if (!disabled) {
      setAnchorEl(event.currentTarget);
    }
  };

  const closeMenu = () => setAnchorEl(null);

  const handleSelect = (language: string) => {
    onChange?.(language);
    closeMenu();
  };

  return (
    <Box display="flex" alignItems="center" sx={languageSwitcherStyle}>
      <IconButton onClick={openMenu} disabled={disabled}>
        <FaGlobe size={size === "small" ? 16 : 20} style={globeIconStyle} />
        <Typography
          variant="body2"
          sx={{ ml: 0.5, fontWeight: 600, ...languageNameStyle }}
        >
          {current}
        </Typography>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={closeMenu}
      >
        {options.map((lang) => (
          <MenuItem
            key={lang.shortLanguageName}
            selected={lang.shortLanguageName === current}
            onClick={() => handleSelect(lang.fullLanguageName)}
          >
            {lang.fullLanguageName}
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

export default LanguageSwitcher;
