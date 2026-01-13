import Form from "../../Organisms/Form/Form";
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
      <Form
        title="Forgot Password"
        titleStyle = {{
          color:"#333",
          fontSize:"1.75rem",
          margin:"0 0 1.5rem 0",
        }}
        width={400}
        fields={[
          {
            name: "email",
            type : "email",
            placeholder : "Enter your registered mail",
            grid: { xs: 12 },
            inputStyle: {
            },
          },

        ]}
        fieldStyle={{}}
        primaryButton={{
          label: "Send Code",
        }}
      />
    </PageWrapper>
  );
};

export default ForgotPasswordPage;
