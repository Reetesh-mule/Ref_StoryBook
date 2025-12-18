import ForgotPasswordContainer from "../../Molecules/ForgotPasswordForm/ForgotPasswordForm";
import { ForgotPasswordContainerStyle } from "../../Molecules/ForgotPasswordForm/ForgotPasswordStyle";


function VerifyCode() {
    
    return(
        <>
        <ForgotPasswordContainerStyle>
            <ForgotPasswordContainer 
                headingLabel="Verify Code" 
                inputType="number" 
                inputPlaceholder="Enter verification code"
                buttonLabel="Confirm"
            />
        </ForgotPasswordContainerStyle>
        </>
    )
}
export default VerifyCode;