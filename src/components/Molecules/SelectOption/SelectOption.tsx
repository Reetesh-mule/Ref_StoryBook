import React from "react";
import { Select, Grid, MenuItem, FormHelperText } from "@mui/material";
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

  @media(max-width: 752px){
  width: 100%;
  }
`;


interface SelectOptionProps {
  label?: string;
  noValue?: string;
  selectItem: string[];

  value?: string;
  onChange?: (event: any) => void;

  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;

  labelStyleSx? : object;
  selectSx? : object;
  menuItemSx? : object;
}

const SelectOption: React.FC<SelectOptionProps> = ({
  label = "Label",
  noValue = "Select option",
  selectItem = [],
  value = "",
  onChange,
  disabled = false,
  required = false,
  error = false,
  helperText,
  fullWidth = true,
  labelStyleSx,
  selectSx,
  menuItemSx,
}) => {
  return (
    <Grid style={{ display: "flex", alignItems: "center" }}>
      <FormInput>
        <Label 
          text={label} 
          sx={{
            width: "10rem",
            fontSize: "1rem",
            fontWeight: "bold",
            ...labelStyleSx
          }}
        />

        <Select
          fullWidth={fullWidth}
          value={value}
          onChange={onChange}
          displayEmpty
          disabled={disabled}
          error={error}
          style={{...selectSx}}
        >
          <MenuItem value="" disabled style={{...menuItemSx}}>
            {noValue}
          </MenuItem>

          {selectItem.map((item) => (
            <MenuItem key={item} value={item} style={{...menuItemSx}}>
              {item}
            </MenuItem>
          ))}
        </Select>

        {helperText && (
          <FormHelperText error={error}>{helperText}</FormHelperText>
        )}
      </FormInput>
    </Grid>
  );
};

export default SelectOption;
