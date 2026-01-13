// import type { CSSProperties } from "react";
// import type { LinkTarget } from "../../Atoms/Link/Link";

// export interface ResumeDownloadCellProps {
//   /** Resume URL */
//   url: string;

//   /** Button text */
//   label?: string;

//   /** Disable button */
//   disabled?: boolean;

//   /** Link target */
//   target?: LinkTarget;
   
//   linkStyle?: CSSProperties;
//   /** Button styles (MUI sx) */
//   buttonSx?: {
//     backgroundColor?: string;
//     color?: string;
//     hoverBg?: string;
//     hoverColor?: string;
//     fontSize?: string | number;
//     fontWeight?: number;
//     px?: number;
//     py?: number;
//     borderRadius?: string | number;
//     [key: string]: any;
//   };

//   /** Link styles */
//   linkStyle?: CSSProperties;
// }
import type { CSSProperties } from "react";
import type { LinkTarget } from "../../Atoms/Link/Link";

export type LinkButtonColor = "primary" | "secondary" | "danger";

export interface LinkButtonProps {
  href: string;
  label: string;

  disabled?: boolean;
  target?: LinkTarget;

  /** Predefined color variants */
  color?: LinkButtonColor;

  /** Custom colors (override predefined) */
  customColor?: string;
  customHoverColor?: string;

  /** Wrapper custom style */
  wrapperStyle?: CSSProperties;

  /** Link custom style */
  linkStyle?: CSSProperties;

  /** Button MUI sx styles */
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
