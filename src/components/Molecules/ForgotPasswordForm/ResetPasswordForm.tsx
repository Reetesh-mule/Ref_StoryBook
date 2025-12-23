import Heading from "../../Atoms/Heading/Heading";
import { Button, FormContainer, Input } from "./ForgotPasswordStyle";

interface ResetPasswordProps{
    headingLabel? : string,
    password? : string,
    confirmPassword? : string,
    passwordPlaceholder?:string,
    confirmPasswordPlaceholder?:string,
    buttonLabel? : string,
}

function ResetPasswordForm ({
    headingLabel = "Reset Password", password,confirmPassword, passwordPlaceholder,confirmPasswordPlaceholder, buttonLabel}: ResetPasswordProps
) {
  return (
    <>
      <FormContainer>
          <Heading
            typeHeading="h2"
            label={headingLabel}
            color="#333"
            fontSize="1.75rem"
            margin="0 0 1.5rem 0"
          />
          <Input
          type={password}
          placeholder={passwordPlaceholder}
        />
        <Input
          type={confirmPassword}
          placeholder={confirmPasswordPlaceholder}
        />
        <Button >
          {buttonLabel}
        </Button>
        </FormContainer>
    </>
  );
}
export default ResetPasswordForm;
