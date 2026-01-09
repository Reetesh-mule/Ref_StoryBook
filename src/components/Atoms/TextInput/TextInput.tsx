import { TextField } from "@mui/material";
import type { ChangeEvent } from "react";

export interface TextInputProps {
 
  label?: string;
  name: string;
  id?: string;
  type?: "text" | "email" | "password" | "number" | "search" | "tel" | "date";

  placeholder? : string, 
  value?: string | number;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
  sx? : object
}

const TextInput = ({
  label,
  name,
  id,
  type = "text",
  value,
  placeholder,
  onChange,
  required = false,
  disabled = false,
  error = false,
  helperText,
  fullWidth = true,
  sx
}: TextInputProps) => {
  return (
    <TextField
      id={id ?? name}
      name={name}
      label={label}
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      required={required}
      disabled={disabled}
      error={error}
      helperText={helperText}
      fullWidth={fullWidth}
      sx={{
        fontSize : "16px",
        ...sx,
      }}
    />
  );
};

export default TextInput;
