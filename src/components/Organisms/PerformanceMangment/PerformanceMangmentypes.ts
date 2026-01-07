import type { FeatureListProps } from "../../Molecules/FeatureList/FeatureList.types";

export interface SectionBlockProps {
  title: string;
  description: string;

  features: FeatureListProps["items"];

  imageSrc: string;
  imageAlt: string;

  learnMoreLabel?: string;
  learnMoreHref?: string;
}
