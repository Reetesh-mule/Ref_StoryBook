import Form from "../../Organisms/Form/Form";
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
      <Form
        title="Reset Password"
        titleStyle = {{
          color:"#333",
          fontSize:"1.75rem",
          margin:"0 0 1.5rem 0",
        }}
        width={400}
        fields={[
          {
            name: "password",
            type : "password",
            placeholder : "Enter new password",
            grid: { xs: 12 },
            inputStyle: {
            },
          },
          {
            name: "confirmPassword",
            type : "password",
            placeholder : "Enter confirm password",
            grid: { xs: 12 },
            inputStyle: {
            },
          },
        ]}
        fieldStyle={{}}
        primaryButton={{
          label: "Change Password",
        }}
      />
    </PageWrapper>
  );
};

export default ResetPasswordPage;
