// import type { SxProps, Theme } from "@mui/material";

export type FieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "date";

export interface FormFieldConfig {
  name: string;
  label: string;
  labelSx? : object;
  type?: FieldType;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  showPasswordToggle?: boolean;
  grid?: {
    xs?: number;
    sm?: number;
    md?: number;
  };
  sx?: object;
}

export interface FormButtonConfig {
  label: string;
  onClick?: () => void;
  fullWidth?: boolean;
  sx?: object;
}

export interface FormProps {
  title: string;
  titleSx?: object;
  subtitle?: string;
  subtitleSx?: object;

  headerIcon?: React.ReactNode;
  headerIconSx? : object;

  width?: string | number;
  fields: FormFieldConfig[];

  primaryButton: FormButtonConfig;
  secondaryButton?: FormButtonConfig;

  onSubmit?: (data: Record<string, string>) => void;

  containerSx?: {};
}
