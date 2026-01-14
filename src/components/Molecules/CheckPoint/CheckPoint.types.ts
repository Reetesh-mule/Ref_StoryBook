import type { TypographyProps } from "@mui/material";
import type { MuiIconName } from "../../Atoms/Icon/mui-icons.map";
export interface CheckPointProps {
  label: string;
  iconName?: MuiIconName;
  iconSize?: number;
  iconVariant?: "success" | "error" | "warning" | "info" | "primary";
  iconColor?: string; 
  gap?: number;
  align?: "flex-start" | "center";
  textVariant?: TypographyProps["variant"];
  textColor?: TypographyProps["color"];
  fontWeight?: TypographyProps["fontWeight"];
  textProps?: Partial<TypographyProps>;
  customIcon?: React.ReactNode;
  style?: React.CSSProperties; 
}
