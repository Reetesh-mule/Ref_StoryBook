import { Box, useTheme } from "@mui/material";
import Icon from "../../Atoms/Icon/Icon";
import Paragraph from "../../Atoms/Paragraph/Paragraph";
import type { CheckPointProps } from "./CheckPoint.types";
const CheckPoint = ({
  label,
  iconName = "Check", 
  iconSize = 16,
  iconVariant = "success",
  gap = 1,
  align = "center",
  textVariant = "body1",
  textColor = "text.primary",
  fontWeight = 400,
  textProps,
  customIcon,
  style, 
  iconColor, 
}: CheckPointProps) => {
  const theme = useTheme();
  const iconColorMap = {
    success: theme.palette.success.main,
    error: theme.palette.error.main,
    warning: theme.palette.warning.main,
    info: theme.palette.info.main,
    primary: theme.palette.primary.main,
  };
  return (
    <Box display="flex" alignItems={align} gap={gap} style={style}>
      {customIcon ?? (
        <Icon
          iconName={iconName}
          size={iconSize}
          color={iconColor || iconColorMap[iconVariant]} 
          ariaLabel={iconName}
        />
      )}
      <Paragraph
        label={label}
        variant={textVariant}
        color={textColor}
        fontWeight={fontWeight}
        {...textProps}
      />
    </Box>
  );
};

export default CheckPoint;
