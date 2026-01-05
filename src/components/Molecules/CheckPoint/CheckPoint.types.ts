import type { ReactNode } from "react";
import type { TypographyProps } from "@mui/material";
export interface CheckPointProps {
  label: string;
  icon?: ReactNode;
  iconVariant?: "success" | "error" | "info" | "warning";
  textColor?: TypographyProps["color"];
  textVariant?: TypographyProps["variant"];
  textProps?: TypographyProps;
  fontWeight?: TypographyProps["fontWeight"];
  iconSize?: number;
  gap?: number;
}
