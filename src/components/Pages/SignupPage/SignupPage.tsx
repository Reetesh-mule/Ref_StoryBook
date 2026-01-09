import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { Avatar } from "@mui/material";
import Form from "../../Organisms/Form/Form";

const SignUpForm = () => {
  return (
    <Form
      title="Sign up"
      width={400}
      headerIcon={
        <Avatar sx={{ m: "0 auto 8px", bgcolor: "secondary.main" }}>
          <LockOutlinedIcon />
        </Avatar>
      }
      fields={[
        {
          name: "firstName",
          label: "First Name",
          grid: { sm: 6 },
        },
        {
          name: "lastName",
          label: "Last Name",
          grid: { sm: 6 },
        },
        {
          name: "email",
          label: "Email Address",
          type: "email",
        },
        {
          name: "password",
          label: "Password",
          type: "password",
          showPasswordToggle: true,
        },
      ]}
      primaryButton={{
        label: "Sign Up",
      }}
    />
  );
};

export default SignUpForm;
