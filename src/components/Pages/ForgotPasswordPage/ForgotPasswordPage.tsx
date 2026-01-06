import ForgotPasswordForm from "../../Molecules/ChangePassword/ForgotPasswordForm";
import styled from "styled-components";

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f7f8fa;
`;

const ForgotPasswordPage = () => {
  return (
    <PageWrapper>
      <ForgotPasswordForm inputPlaceholder="Enter your registered email"/>
    </PageWrapper>
  );
};

export default ForgotPasswordPage;
