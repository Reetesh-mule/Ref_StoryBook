import { Switch as MuiSwitch, FormControlLabel } from "@mui/material";

interface SwitchProps {
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  switchStyle? : object;
}

const Switch = ({ label, checked, onChange, switchStyle }: SwitchProps) => {
  return (
    <FormControlLabel
      control={
        <MuiSwitch
          checked={checked}
          onChange={(e) => onChange?.(e.target.checked)}
          sx={switchStyle}
        />
      }
      label={label}
    />
  );
};

export default Switch;
