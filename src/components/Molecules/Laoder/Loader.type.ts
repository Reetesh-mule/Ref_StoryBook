export type LoaderVariant =
  | "spinner"
  | "progressBar"
  | "conicSpinner"
  | "maskedSpinner"
  | "dots"
  | "segmentedSpinner";

export interface LoaderProps {
  variant?: LoaderVariant;
  size?: number;
  color?: string;
  message?: string;
  showMessage?: boolean;
  centered?: boolean;
}
