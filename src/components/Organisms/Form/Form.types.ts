// import type { SxProps, Theme } from "@mui/material";

export type FieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "date"
  | "select"

export interface FormFieldConfig {
  name: string;
  label?: string;
  textInputlabel? : string;
  labelSx? : object;
  type?: FieldType;
  placeholder?: string;
  required?: boolean;
  options? :string[] | number[], 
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
  fieldSx? : object;

  primaryButton: FormButtonConfig;
  secondaryButton?: FormButtonConfig;

  onSubmit?: (data: Record<string, string>) => void;

  containerSx?: {};
}
