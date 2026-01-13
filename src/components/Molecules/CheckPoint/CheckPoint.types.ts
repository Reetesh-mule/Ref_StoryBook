
// import type { TypographyProps } from "@mui/material";
// import type { IconName } from "../../Atoms/Icon/Icons.icon";

// export interface CheckPointProps {
//   label: string;

//   iconName?: IconName;
//   iconSize?: number;
//   iconVariant?: "success" | "error" | "warning" | "info";

//   gap?: number;

//   textColor?: TypographyProps["color"];
//   textVariant?: TypographyProps["variant"];
//   fontWeight?: TypographyProps["fontWeight"];
//   textProps?: Partial<TypographyProps>;
// }
import type { TypographyProps } from "@mui/material";
import type { MuiIconName } from "../../Atoms/Icon/mui-icons.map";

export interface CheckPointProps {
  label: string;

  iconName?: MuiIconName;
  iconSize?: number;
  iconVariant?: "success" | "error" | "warning" | "info" | "primary";
  iconColor?: string; // New optional prop for custom icon color

  gap?: number;
  align?: "flex-start" | "center";

  textVariant?: TypographyProps["variant"];
  textColor?: TypographyProps["color"];
  fontWeight?: TypographyProps["fontWeight"];

  textProps?: Partial<TypographyProps>;

  customIcon?: React.ReactNode;

  style?: React.CSSProperties; // New prop for custom style
}
