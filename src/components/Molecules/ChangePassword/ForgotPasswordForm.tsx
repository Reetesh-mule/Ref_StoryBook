import Button from "../../Atoms/Button/Button";
import Heading from "../../Atoms/Heading/Heading";
import TextInput from "../../Atoms/TextInput/TextInput";
import { AuthFormContainer } from "./AuthFormContainer.styles";
import type { TextInputProps } from "../../Atoms/TextInput/TextInput";

export interface ForgotPasswordFormProps {
  headingLabel?: string;
  headingSx? : object;
  inputType?: TextInputProps["type"];
  inputSx?: object;
  inputPlaceholder?: string;
  buttonLabel?: string;
  buttonSx? : object;

  disabled?: boolean;
  loading?: boolean;

  onSubmit?: () => void;
  onInputChange?: (value: string) => void;
}

const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  headingLabel = "Forgot Password",
  inputType = "email",
  inputPlaceholder = "Enter your email",
  buttonLabel = "Send Code",
  disabled = false,
  loading = false,
  headingSx,
  inputSx,
  buttonSx,
  onSubmit,
  onInputChange,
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
        name="email"
        type={inputType}
        placeholder={inputPlaceholder}
        disabled={disabled}
        onChange={(e) => onInputChange?.(e.target.value)}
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
            ...inputSx
        }}
      />

      <Button
        label= {loading ? "Sending..." : buttonLabel}
        disabled={disabled || loading}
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
            ...buttonSx,
        }}
      />
       
    </AuthFormContainer>
  );
};

export default ForgotPasswordForm;
