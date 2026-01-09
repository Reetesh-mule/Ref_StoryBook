import { Box } from "@mui/material";
import { ICON_MAP, type IconName } from "./Icons.icon";

export interface IconProps {
  iconName: IconName;
  size?: number;
  color?: string;
  backgroundColor?: string;
  shape?: "none" | "circle" | "square";
  ariaLabel?: string;
  sx?: object;
}

const Icon = ({
  iconName,
  size = 24,
  color,
  backgroundColor,
  shape = "none",
  ariaLabel,
  sx
}: IconProps) => {
  const IconComponent = ICON_MAP[iconName];

  return (
    <Box
      role="img"
      aria-label={ariaLabel}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        color,
        backgroundColor,
        borderRadius:
          shape === "circle" ? "50%" : shape === "square" ? "4px" : "0",
          ...sx
      }}
    >
      <IconComponent size={size} />
    </Box>
  );
};

export default Icon;
