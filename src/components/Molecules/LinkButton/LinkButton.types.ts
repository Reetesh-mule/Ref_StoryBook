import type { CSSProperties } from "react";
import type { LinkTarget } from "../../Atoms/Link/Link";
export type LinkButtonColor = "primary" | "secondary" | "danger";
export interface LinkButtonProps {
  href: string;
  label: string;
  disabled?: boolean;
  target?: LinkTarget;
  color?: LinkButtonColor;
  customColor?: string;
  customHoverColor?: string;
  wrapperStyle?: CSSProperties;
  linkStyle?: CSSProperties;
  buttonStyle?: {
    fontSize?: string | number;
    fontWeight?: number;
    px?: number;
    py?: number;
    borderRadius?: string | number;
    width?: string | number;
    [key: string]: any;
  };
}
