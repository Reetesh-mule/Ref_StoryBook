import type { CheckPointProps } from "../CheckPoint/CheckPoint.types";
import type { BoxProps } from "@mui/material";
export interface FeatureListProps {
  items: CheckPointProps[];
  gap?: number;
  iconVariant?: CheckPointProps["iconVariant"];
  iconSize?: number;
  textColor?: CheckPointProps["textColor"] | string;
  textVariant?: CheckPointProps["textVariant"];
  containerProps?: BoxProps;
}
