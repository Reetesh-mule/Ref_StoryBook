import { TextField } from "@mui/material";
import type { ChangeEvent } from "react";

export interface TextInputProps {
 
  label?: string;
  name: string;
  id?: string;
  type?: "text" | "email" | "password" | "number" | "search" | "tel";


  value?: string | number;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
}

const TextInput = ({
  label,
  name,
  id,
  type = "text",
  value,
  onChange,
  required = false,
  disabled = false,
  error = false,
  helperText,
  fullWidth = true,
}: TextInputProps) => {
  return (
    <TextField
      id={id ?? name}
      name={name}
      label={label}
      type={type}
      value={value}
      onChange={onChange}
      required={required}
      disabled={disabled}
      error={error}
      helperText={helperText}
      fullWidth={fullWidth}
    />
  );
};

export default TextInput;
