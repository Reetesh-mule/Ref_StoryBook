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

export interface FieldOption {
  label: string;
  value: string;
}

export interface FormFieldConfig {
  name: string;
  label?: string;
  textInputlabel? : string;
  labelStyle? : object;
  type?: FieldType;
  placeholder?: string;
  options? :FieldOption[]; 

  required?: boolean;
  disabled?: boolean;
  showPasswordToggle?: boolean;
  grid?: {
    xs?: number;
    sm?: number;
    md?: number;
  };
  inputStyle?: object;
}

export interface CheckboxProps {
  label: string;
  name: string;
  checked?: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
  checkboxStyle?: object;
}
export interface FormButtonConfig {
  label: string;
  onClick?: () => void;
  fullWidth?: boolean;
  buttonStyle?: object;
}

export type LinkTarget = "_self" | "_blank";
export interface HyperLinkProps {
  label: string;
  href: string;

  target?: LinkTarget;
  disabled?: boolean;
  underline?: boolean;
  hyperLinkStyle? : object;
}

export interface FormProps {
  title: string;
  titleStyle?: object;
  subtitle?: string;
  subtitleStyle?: object;

  headerIcon?: React.ReactNode;
  headerIconStyle? : object;

  width?: string | number;
  fields: FormFieldConfig[];
  fieldStyle? : object;

  checkbox? : CheckboxProps;

  primaryButton: FormButtonConfig;
  secondaryButton?: FormButtonConfig;

  onSubmit?: (data: Record<string, string>) => void;

  hyperLinks?: HyperLinkProps[];
  hyperLinksContainerStyle?: object;

  containerStyle?: {};
}


