import { Checkbox as MuiCheckbox, FormControlLabel } from "@mui/material";
import type { ChangeEvent } from "react";

export interface CheckboxProps {
  label: string;
  name: string;
  checked?: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
  checkboxStyle?: object;
}

const Checkbox = ({
  label,
  name,
  checked,
  onChange,
  disabled = false,
  required = false,
  checkboxStyle,
}: CheckboxProps) => {
  return (
    <FormControlLabel
      control={
        <MuiCheckbox
          name={name}
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          required={required}
          sx={{...checkboxStyle}}
        />
      }
      label={label}
    />
  );
};

export default Checkbox;
