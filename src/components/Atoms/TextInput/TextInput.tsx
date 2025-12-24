import { TextField } from "@mui/material";

interface TextInputProps {
    labelName? : string,
}


function TextInput({labelName} : TextInputProps) {
    
    return(
        <>
        <TextField
          autoComplete="given-name"
          name={labelName}
          fullWidth
          id={labelName}
          label={labelName}
        />
        </>
    )
}
export default TextInput;