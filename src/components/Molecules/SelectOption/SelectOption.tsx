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
  selectContainerStyle? : object;
  label?: string;
  name? : string;
  noValue?: string;
  selectItem: { label: string; value: any }[] | { label: string; value: any }[];

  value?: string;
  onChange?: (event: any) => void;

  gridXs?: {xs?: number, md?: number, sm? : number},

  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;

  labelStyleSx? : object;
  selectStyle? : object;
  menuItemStyle? : object;
}

const SelectOption: React.FC<SelectOptionProps> = ({
  selectContainerStyle,
  label,
  name,
  noValue = "Select option",
  selectItem = [],
  value = "",
  gridXs,
  onChange,
  disabled = false,
  required = false,
  error = false,
  helperText,
  fullWidth = true,
  labelStyleSx,
  selectStyle,
  menuItemStyle,
}) => {
  return (
    <Grid size={gridXs} style={{ display: "flex", alignItems: "center", ...selectContainerStyle }}>
      <FormInput>
        { label && (
          <Label 
          text={label} 
          labelStyle={{
            width: "10rem",
            fontSize: "1rem",
            fontWeight: "bold",
            ...labelStyleSx
          }}
        />
        )}

        <Select
          fullWidth={fullWidth}
          value={value}
          name={name}
          onChange={onChange}
          displayEmpty
          disabled={disabled}
          required ={required}
          error={error}
          style={{...selectStyle}}
        >
          <MenuItem value="" disabled style={{...menuItemStyle}}>
            {noValue}
          </MenuItem>

          {selectItem.map((item) => (
            <MenuItem key={item.value} value={item.value} style={{...menuItemStyle}}>
              {item.label}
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
