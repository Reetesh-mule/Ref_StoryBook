import ResetPasswordForm from "../../Molecules/ChangePassword/ResetPasswordForm";
import styled from "styled-components";

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f7f8fa;
`;

const ResetPasswordPage = () => {
  return (
    <PageWrapper>
      <ResetPasswordForm />
    </PageWrapper>
  );
};

export default ResetPasswordPage;
