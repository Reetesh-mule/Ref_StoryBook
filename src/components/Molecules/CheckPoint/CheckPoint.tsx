import { Box, useTheme } from "@mui/material";
import Icon from "../../Atoms/Icon/Icon";
import Paragraph from "../../Atoms/Paragraph/Paragraph";
import type { CheckPointProps } from "./CheckPoint.types";

const CheckPoint = ({
  label,
  iconName = "Check",
  iconVariant = "success",
  iconSize = 16,
  gap = 1,
  textColor = "text.primary",
  textVariant = "body1",
  fontWeight = 400,
  textProps,
}: CheckPointProps) => {
  const theme = useTheme();

  const iconColorMap = {
    success: theme.palette.success.main,
    error: theme.palette.error.main,
    warning: theme.palette.warning.main,
    info: theme.palette.info.main,
  };

  return (
    <Box display="flex" alignItems="center" gap={gap}>
      <Icon
        iconName={iconName}
        size={iconSize}
        color={iconColorMap[iconVariant]}
        ariaLabel={iconName}
      />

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
