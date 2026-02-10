import {
  Radio,
  RadioGroup as MuiRadioGroup,
  FormControlLabel,
} from "@mui/material";

interface Option {
  label: string;
  value: string;
  optionStyle? : React.CSSProperties;
}

interface RadioGroupProps {
  name: string;
  options: Option[];
  value?: string;
  onChange?: (value: string) => void;
  radioStyle? : React.CSSProperties;
}

const RadioGroup = ({ name, options, value, onChange, radioStyle }: RadioGroupProps) => {
  return (
    <MuiRadioGroup
      name={name}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      sx={radioStyle}
    >
      {options.map((opt) => (
        <FormControlLabel
          key={opt.value}
          value={opt.value}
          control={<Radio />}
          label={opt.label}
          sx={opt.optionStyle}
        />
      ))}
    </MuiRadioGroup>
  );
};

export default RadioGroup;
