import Button from "../../Atoms/Button/Button";
import Heading from "../../Atoms/Heading/Heading";
import TextInput from "../../Atoms/TextInput/TextInput";
import { AuthFormContainer } from "./AuthFormContainer.styles";
import type { TextInputProps } from "../../Atoms/TextInput/TextInput";

export interface VerifyCodeFormProps {
  headingLabel?: string;
  inputType? : TextInputProps["type"],
  placeholder?: string;
  buttonLabel?: string;

  headingSx? : object;
  inputSx? : object;
  buttonSx? :object;

  onCodeChange?: (value: string) => void;
  onSubmit?: () => void;
}

const VerifyCodeForm: React.FC<VerifyCodeFormProps> = ({
  headingLabel = "Verify Code",
  inputType = "number",
  placeholder = "Enter verification code",
  buttonLabel = "Confirm",
  headingSx, 
  inputSx,
  buttonSx,
  onCodeChange,
  onSubmit,
}) => {
  return (
    <AuthFormContainer>
      <Heading 
        variant="h2" 
        label={headingLabel} 
        sx={{
            color:"#333",
            fontSize:"1.75rem",
            margin:"0 0 1.5rem 0",
            ...headingSx,
        }}
    />

      <TextInput
        name="password"
        type={inputType}
        placeholder={placeholder}
        onChange={(e) => onCodeChange?.(e.target.value)}
        sx={{
            width: "100%",
            padding:" 0.75rem",
            marginBottom: "1.25rem",
            borderRadius: "6px",
            fontSize: "1rem",
            boxSizing:" border-box",
            transition: "border-color 0.2s",

            "&:focus": {
              border: "1px solid #007bff",
              outline: "none"
            },
            ...inputSx,
        }}
      />

      <Button
        label= {buttonLabel}
        onClick={onSubmit}
        sx={{
            width: "100%",
            padding: "0.75rem",
            background: "linear-gradient(135deg, #007bff, #0056b3)",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontSize: "1rem",
            cursor: "pointer",
            transition: "background 0.2s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            textTransform: "none",
                   
           "&:hover": {
              background: "linear-gradient(135deg, #0056b3, #007bff)",
            },
           
            "&:disabled" : {
              cursor:" not-allowed",
              background: "linear-gradient(135deg, #007bff, #0056b3)",
              opacity:" 0.6"
            },
            ...buttonSx
        }}
      />
    </AuthFormContainer>
  );
};

export default VerifyCodeForm;
