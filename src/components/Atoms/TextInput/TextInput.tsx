import { TextField } from "@mui/material";
import type { ChangeEvent, CSSProperties } from "react";
export interface TextInputProps {
  label?: string;
  name: string;
  id?: string;
  type?: "text" | "email" | "password" | "number" | "search" | "tel" | "date" | "file" | "time";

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

type ForceShrinkType = "date" | "time" | "datetime-local" | "file";

const isForceShrinkType = (type?: string): type is ForceShrinkType => {
  return ["date", "time", "datetime-local", "file"].includes(type ?? "");
};

const shouldForceShrink =
  isForceShrinkType(type) ||
  Boolean(value) ||
  Boolean(defaultValue);

  return (
   <TextField
  id={id ?? name}
  name={name}
  variant="outlined"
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
  {...(shouldForceShrink && {
    slotProps: {
      inputLabel: {
        shrink: true,
      },
    },
  })}
  sx={{
    "& .MuiInputBase-root": {
      height: "48px",
      alignItems: "center",
      ...style
    },
    "& .MuiInputBase-input": {
      padding: "12px 14px",
      ...style
    },
    fontSize: "16px",
    ...style,
  }}
/>

  );
};

export default TextInput;
