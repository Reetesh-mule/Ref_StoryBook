import { TextField } from "@mui/material";
import type { ChangeEvent, CSSProperties } from "react";
export interface TextInputProps {
  label?: string;
  name: string;
  id?: string;
  type?: "text" | "email" | "password" | "number" | "search" | "tel" | "date";

  placeholder? : string, 
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
  style?: CSSProperties;
  "aria-label"?: string;
}

const TextInput = ({
  label,
  name,
  id,
  type = "text",
  value,
  defaultValue,
  placeholder,
  onChange,
  required = false,
  disabled = false,
  error = false,
  helperText,
  fullWidth = true,
  style,
  "aria-label": ariaLabel,
}: TextInputProps) => {
  return (
    <TextField
      id={id ?? name}
      name={name}
      label={label}
      type={type}
      value={value}
      defaultValue={defaultValue}
      placeholder={placeholder}
      onChange={onChange}
      required={required}
      disabled={disabled}
      error={error}
      helperText={helperText}
      fullWidth={fullWidth}
      aria-label={ariaLabel}
      style={{
        fontSize: "16px", 
        ...style, 
      }}
    />
  );
};

export default TextInput;
