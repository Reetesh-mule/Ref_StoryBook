import Form from "../../Organisms/Form/Form";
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
      <Form
        title="Verify Code"
        titleStyle={{
          color: "#333",
          fontSize: "1.75rem",
          margin: "0 0 1.5rem 0",
        }}
        width={400}
        fields={[
          {
            name: "verifyCodeNumber",
            type: "number",
            placeholder: "Enter verification code",
            grid: { xs: 12 },
            inputStyle: {},
          },
        ]}
        fieldStyle={{}}
        primaryButton={{
          label: "Confirm",
        }}
      />{" "}
    </PageWrapper>
  );
};

export default VerifyCodePage;
