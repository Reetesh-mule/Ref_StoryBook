import { ForgotPasswordContainerStyle } from "../../Molecules/ForgotPasswordForm/ForgotPasswordStyle";
import ResetPasswordForm from "../../Molecules/ForgotPasswordForm/ResetPasswordForm";


function ResetPassword() {
    
    return(
        <>
        <ForgotPasswordContainerStyle>
            <ResetPasswordForm 
                headingLabel="Reset Password" 
                password="password" 
                confirmPassword="password" 
                passwordPlaceholder="Enter new password"
                confirmPasswordPlaceholder="Enter confirm password"
                buttonLabel="Change Password"
            />
        </ForgotPasswordContainerStyle>
        </>
    )
}
export default ResetPassword;