import Heading from "../../Atoms/Heading/Heading";
import { Button, FormContainer, Input } from "./ForgotPasswordStyle";

interface ForgotPasswordFormProps{
    headingLabel? : string,
    inputType? : string,
    inputPlaceholder?:string,
    buttonLabel? : string,
}

function ForgotPasswordForm ({
    headingLabel, inputType, inputPlaceholder, buttonLabel}: ForgotPasswordFormProps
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
          type={inputType}
          placeholder={inputPlaceholder}
        />
        <Button >
          {buttonLabel}
        </Button>
        </FormContainer>
    </>
  );
}
export default ForgotPasswordForm;
