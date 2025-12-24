import { Grid, TextField } from "@mui/material";
import React from "react";
import { FormInput, LableStyle } from '../Employee/PaymentSlip.style';


export interface InputFormProp{
    label : string,
    type : string,
    name : string,
}
   

const InputForm: React.FC<InputFormProp> = ({label= "Name",type = "text", name = "name"})=>{
    
 return(
     <>
     <Grid  style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
        <FormInput>
            <LableStyle htmlFor="name">{label}: </LableStyle>
            <TextField 
               fullWidth
               label={label}
               name={name}
               type={type}
               margin="normal"
               autoComplete="off"
               required
               disabled={true}
            />
        </FormInput>   
     </Grid>
     </>
 )
}
export default InputForm;