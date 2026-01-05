import { Box } from "@mui/material";
import CheckPoint from "../CheckPoint/CheckPoint";
import type { FeatureListProps } from "./FeatureList.types";
const FeatureList = ({
  items,
  gap = 1.5,
  iconVariant,
  iconSize,
  textColor = "#4f46e5",
  textVariant,
  containerProps,
}: FeatureListProps) => {
  return (
    <Box display="flex" flexDirection="column" gap={gap} {...containerProps}>
      {items.map((item, index) => (
        <CheckPoint
          key={index}
          {...item}
          iconVariant={item.iconVariant ?? iconVariant}
          iconSize={item.iconSize ?? iconSize}
          textColor={item.textColor ?? textColor}
          textVariant={item.textVariant ?? textVariant}
        />
      ))}
    </Box>
  );
};

export default FeatureList;
