import ForgotPasswordContainer from "../../Molecules/ForgotPasswordForm/ForgotPasswordForm";
import { ForgotPasswordContainerStyle } from "../../Molecules/ForgotPasswordForm/ForgotPasswordStyle";


function ForgotPassword() {
    
    return(
        <>
        <ForgotPasswordContainerStyle>
            <ForgotPasswordContainer 
                headingLabel="Forgot Password" 
                inputType="email" 
                inputPlaceholder="Enter your registered email"
                buttonLabel="Send Code"
            />
        </ForgotPasswordContainerStyle>
        </>
    )
}
export default ForgotPassword;