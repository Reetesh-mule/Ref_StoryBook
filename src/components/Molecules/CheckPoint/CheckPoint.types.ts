
import type { TypographyProps } from "@mui/material";
import type { IconName } from "../../Atoms/Icon/Icons.icon";

export interface CheckPointProps {
  label: string;

  iconName?: IconName;
  iconSize?: number;
  iconVariant?: "success" | "error" | "warning" | "info";

  gap?: number;

  textColor?: TypographyProps["color"];
  textVariant?: TypographyProps["variant"];
  fontWeight?: TypographyProps["fontWeight"];
  textProps?: Partial<TypographyProps>;
}
