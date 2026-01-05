import VerifyCodeForm from "../../Molecules/ChangePassword/VerifyCodeForm";
import styled from "styled-components";

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f7f8fa;
`;

const VerifyCodePage = () => {
  return (
    <PageWrapper>
      <VerifyCodeForm />
    </PageWrapper>
  );
};

export default VerifyCodePage;
