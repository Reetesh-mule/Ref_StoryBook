import React from "react";
import { Grid } from "@mui/material";
import styled from "styled-components";
import TextInput from "../../Atoms/TextInput/TextInput";
import type { TextInputProps } from "../../Atoms/TextInput/TextInput";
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

export const LableStyle = styled.label`
  
`;

export interface InputFormProp {
  inputContainerStyle? : React.CSSProperties;
  label?: string;
  Inputlabel?: string;
  type?: TextInputProps["type"];
  name?: string;

  gridXs?: {xs?: number, md?: number, sm? : number},

  value?: string | number;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;

  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;

  inputFieldStyle?: React.CSSProperties;
  labelStyleSx?: React.CSSProperties;
}

const InputForm: React.FC<InputFormProp> = ({
  inputContainerStyle,
  label,
  Inputlabel,
  type = "text",
  name = "name",
  value,
  gridXs,
  onChange,
  placeholder,
  disabled = false,
  required = false,
  error = false,
  helperText,
  fullWidth = true,
  inputFieldStyle,
  labelStyleSx,
}) => {
  return (
    <Grid size={gridXs} style={{ display: "flex", alignItems: "space-around" }}>
      <FormInput style={inputContainerStyle}>
        {label && (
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

        <TextInput
          fullWidth={fullWidth}
          type={type}
          label={Inputlabel}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          error={error}
          helperText={helperText}
          style={{
            ...inputFieldStyle}}
        />
      </FormInput>
    </Grid>
  );
};

export default InputForm;
