import Button from "../../Atoms/Button/Button";
import Heading from "../../Atoms/Heading/Heading";
import TextInput from "../../Atoms/TextInput/TextInput";
import { AuthFormContainer } from "./AuthFormContainer.styles";
import type { TextInputProps } from "../../Atoms/TextInput/TextInput";

export interface ResetPasswordFormProps {
  headingLabel?: string;
  inputType? : TextInputProps["type"],
  passwordPlaceholder?: string;
  confirmPasswordPlaceholder?: string;
  buttonLabel?: string;

  disabled?: boolean;
  loading?: boolean;

  headingSx? : object,
  inputSx? : object,
  buttonSx? :object,

  onPasswordChange?: (value: string) => void;
  onConfirmPasswordChange?: (value: string) => void;
  onSubmit?: () => void;
}

const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  headingLabel = "Reset Password",
  inputType = "password",
  passwordPlaceholder = "Enter new password",
  confirmPasswordPlaceholder = "Confirm password",
  buttonLabel = "Change Password",
  disabled = false,
  loading = false,
  headingSx, 
  inputSx,
  buttonSx,
  onPasswordChange,
  onConfirmPasswordChange,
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
        placeholder={passwordPlaceholder}
        disabled={disabled}
        onChange={(e) => onPasswordChange?.(e.target.value)}
        sx={{
            width: "100%",
            padding:" 0.75rem",
            marginBottom: "1.25rem",
            borderRadius: "6px",
            fontSize: "1rem",
            boxSizing:" border-box",
            transition: "border-color 0.2s",
            textTransform: "none",

            "&:focus": {
              border: "1px solid #007bff",
              outline: "none"
            },
            ...inputSx,
        }}
      />

      <TextInput
        name="password"
        type={inputType}
        placeholder={confirmPasswordPlaceholder}
        disabled={disabled}
        onChange={(e) => onConfirmPasswordChange?.(e.target.value)}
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

export default ResetPasswordForm;
