
import type { SxProps, Theme } from "@mui/material";
import type { CSSProperties } from "react";
import type { FeatureListProps } from "../../Molecules/FeatureList/FeatureList.types";

export type MediaPosition = "left" | "right";

export interface AttendanceSectionProps {

  title: string;
  description: string;
  features?: FeatureListProps["items"];


  titleSx?: SxProps<Theme>;
  descriptionSx?: SxProps<Theme>;


  linkSx?: CSSProperties;


  imageSrc: string;
  imageAlt: string;
  mediaPosition?: MediaPosition;

  showCTA?: boolean;
  learnMoreLabel?: string;
  learnMoreHref?: string;

  backgroundColor?: string;
  padding?: string | number;
  gap?: number;
  align?: "flex-start" | "center" | "flex-end";
  textAlign?: "left" | "center";
  sx?: SxProps<Theme>;
}
