import { Select, Grid, MenuItem } from "@mui/material";
import React from "react";
import { FormInput, LableStyle } from "../Employee/PaymentSlip.style";

interface SelectOptionProps {
  noValue? : string,
  label?: string;
  selectItem: string[];
}

const SelectOption: React.FC<SelectOptionProps> = ({ noValue, label="Label", selectItem=["item1", "Item2", "Item3"] }) => {
  return (
    <>
      <Grid
        style={{ display: "flex", flexDirection: "row", alignItems: "center" }}
      >
        <FormInput>
          <LableStyle htmlFor="name">{label}: </LableStyle>
          <Select
            fullWidth
            labelId={label}
            id={label}
            name={label}
            required
            displayEmpty
          >
            <MenuItem value="" disabled>{noValue}</MenuItem>
            {selectItem.map((item) => {
              return  <MenuItem key={item} value={item}>{item}</MenuItem>
            })}
           
          </Select>
        </FormInput>
      </Grid>
    </>
  );
};
export default SelectOption;
