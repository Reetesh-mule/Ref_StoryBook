import { Box } from "@mui/material";
import { FaCheck } from "react-icons/fa";
import Icon from "../../Atoms/Icon/Icon";
import Paragraph from "../../Atoms/Paragraph/Paragraph";
import type { CheckPointProps } from "./CheckPoint.types";
const CheckPoint = ({
  label,
  icon = <FaCheck />,
  iconVariant = "success",
  iconSize = 16,
  gap = 1,
  textColor = "text.primary",
  textVariant = "body1",
fontWeight = 900,
  textProps,
}: CheckPointProps) => {
  return (
    <Box display="flex" alignItems="center" gap={gap}>
      <Icon icon={icon} variant={iconVariant} size={iconSize} decorative />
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
