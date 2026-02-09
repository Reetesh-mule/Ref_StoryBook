import type { ChangeEvent } from "react";

export type FieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "date"
  | "select"
  | "checkbox"
  | "radio"
  | "switch"
  | "file"

export interface FieldOption {
  label: string;
  value: string;
}

export interface FormFieldConfig {
  name?: string;
  label?: string;
  textInputlabel? : string;
  labelStyle? : React.CSSProperties;
  type?: FieldType;
  placeholder?: string;
  options? :FieldOption[]; 
  noValue? : string;
  required?: boolean;
  disabled?: boolean;
  showPasswordToggle?: boolean;
  grid?: {
    xs?: number;
    sm?: number;
    md?: number;
  };
  inputStyle?: React.CSSProperties;
  fieldStyle? : React.CSSProperties;
}

export interface CheckboxProps {
  label: string;
  name: string;
  checked?: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
  checkboxStyle?:  React.CSSProperties;
}
export interface FormButtonConfig {
  label: string;
  onClick?: () => void;
  fullWidth?: boolean;
  buttonStyle?:  object;
}

export type LinkTarget = "_self" | "_blank";
export interface HyperLinkProps {
  label: string;
  href: string;

  target?: LinkTarget;
  disabled?: boolean;
  underline?: boolean;
  hyperLinkStyle? :  React.CSSProperties;
}

export interface FormProps {
  title?: string;
  titleStyle?:  React.CSSProperties;
  subtitle?: string;
  subtitleStyle?:  React.CSSProperties;

  headerIcon?: React.ReactNode;
  headerIconStyle? : object;

  width?: string | number;
  fields: FormFieldConfig[];

  checkbox? : CheckboxProps;

  primaryButton?: FormButtonConfig;
  secondaryButton?: FormButtonConfig;
  buttonContainerStyle? : React.CSSProperties;

  onSubmit?: (data: Record<string, string>) => void;

  hyperLinks?: HyperLinkProps[];
  hyperLinksContainerStyle?: object;

  containerStyle?:  React.CSSProperties;
}


