import React from "react";
import { Grid, Radio, RadioGroup as MuiRadioGroup, FormControlLabel, FormHelperText, FormControl } from "@mui/material";
import styled from "styled-components";
import Label from "../../Atoms/Label/Label";

export const FormInput = styled.div`
  display: flex;
  flex-direction: row;
  height: 4rem;
  width: 40rem;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  font-family: "Roboto", "Helvetica", "Arial", sans-serif;

  @media (max-width: 752px) {
    width: 100%;
  }
`;

interface RadioOption {
  label: string;
  value: string;
  optionStyle?: React.CSSProperties;
}

export interface RadioInputFormProps {
  radioContainerStyle?: React.CSSProperties;

  /** Left-side label */
  label?: string;

  /** RadioGroup props */
  name: string;
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;

  /** Layout */
  gridXs?: { xs?: number; sm?: number; md?: number };

  /** States */
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;

  /** Styling */
  labelStyleSx?: React.CSSProperties;
  radioGroupStyle?: React.CSSProperties;
  radioStyle?: React.CSSProperties;
}

const RadioInputForm: React.FC<RadioInputFormProps> = ({
  radioContainerStyle,
  label,
  name,
  options,
  value,
  onChange,
  gridXs,
  disabled = false,
  required = false,
  error = false,
  helperText,
  labelStyleSx,
  radioGroupStyle,
  radioStyle,
}) => {
  return (
    <Grid size={gridXs}>
      <FormInput style={radioContainerStyle}>
        {label && (
          <Label
            text={label}
            labelStyle={{ ...labelStyleSx,}}
          />
        )}

        <FormControl error={error} required={required} disabled={disabled}>
          <MuiRadioGroup
            row
            name={name}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            sx={radioGroupStyle}
          >
            {options.map((opt) => (
              <FormControlLabel
                key={opt.value}
                value={opt.value}
                control={<Radio sx={radioStyle} />}
                label={opt.label}
                sx={opt.optionStyle}
              />
            ))}
          </MuiRadioGroup>

          {helperText && (
            <FormHelperText>{helperText}</FormHelperText>
          )}
        </FormControl>
      </FormInput>
    </Grid>
  );
};

export default RadioInputForm;
