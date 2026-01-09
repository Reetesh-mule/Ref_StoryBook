// import type { FeatureListProps } from "../../Molecules/FeatureList/FeatureList.types";

// export interface SectionBlockProps {
//   title: string;
//   description: string;

//   features: FeatureListProps["items"];

//   imageSrc: string;
//   imageAlt: string;

//   learnMoreLabel?: string;
//   learnMoreHref?: string;
// }
//--------------
// import type { SxProps, Theme } from "@mui/material";
// import type { FeatureListProps } from "../../Molecules/FeatureList/FeatureList.types";

// export type MediaPosition = "left" | "right";

// export interface AttendanceSectionProps {
//   /** Content */
//   title: string;
//   titleSx : object;
//   descriptionSx: object;
//   description: string;
//   features?: FeatureListProps["items"];

//   /** Media */
//   imageSrc: string;
//   imageAlt: string;
//   mediaPosition?: MediaPosition;

//   /** CTA */
//   showCTA?: boolean;
//   learnMoreLabel?: string;
//   learnMoreHref?: string;

//   /** Layout */
//   backgroundColor?: string;
//   padding?: string | number;
//   gap?: number;
//   align?: "flex-start" | "center" | "flex-end";
//   textAlign?: "left" | "center";

//   /** Style overrides */
//   sx?: SxProps<Theme>;
// }
import type { SxProps, Theme } from "@mui/material";
import type { CSSProperties } from "react";
import type { FeatureListProps } from "../../Molecules/FeatureList/FeatureList.types";

export type MediaPosition = "left" | "right";

export interface AttendanceSectionProps {
  /** Content */
  title: string;
  description: string;
  features?: FeatureListProps["items"];

  /** MUI typography overrides */
  titleSx?: SxProps<Theme>;
  descriptionSx?: SxProps<Theme>;

  /** CTA Link typography overrides (styled-components) */
  linkSx?: CSSProperties;

  /** Media */
  imageSrc: string;
  imageAlt: string;
  mediaPosition?: MediaPosition;

  /** CTA */
  showCTA?: boolean;
  learnMoreLabel?: string;
  learnMoreHref?: string;

  /** Layout */
  backgroundColor?: string;
  padding?: string | number;
  gap?: number;
  align?: "flex-start" | "center" | "flex-end";
  textAlign?: "left" | "center";

  /** Wrapper styles */
  sx?: SxProps<Theme>;
}
