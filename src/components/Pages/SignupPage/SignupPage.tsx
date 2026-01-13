import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { Avatar } from "@mui/material";
import Form from "../../Organisms/Form/Form";

const SignUpForm = () => {
  return (
    <Form
      title="Sign up"
      width={400}
      headerIcon={
        <Avatar sx={{ m: "0 auto 8px", bgcolor: "secondary.main", textAlign: "center" }}>
          <LockOutlinedIcon />
        </Avatar>
      }
      headerIconStyle={{
        position : "relative",
        width : "100%",
        textAlign : "center",
        marginBottom : "10px"
      }}
      fields={[
        {
          name: "firstName",
          textInputlabel: "First Name",
          labelStyle : {
            display : "none",
          },
          grid: { sm: 6 },
          inputStyle : {
            width: "200px"
          }
        },
        {
          name: "lastName",
          textInputlabel: "Last Name",
          grid: { sm: 6 },
          inputStyle : {
            width: "200px"
          }
        },

        {
          name: "email",
          textInputlabel: "Email Address",
          type: "email",
        },
        {
          name: "password",
          textInputlabel: "Password",
          type: "password",
          showPasswordToggle: true,
        },
      ]}
      fieldStyle={{}}
      primaryButton={{
        label: "Sign Up",
      }}

      hyperLinks = { [
      {
        label : "Already have an account? Sign in!",
        href : "#",
        target : "_blank",
        disabled : false,
        underline : true,
        hyperLinkStyle : {},
      }
    ]}
    hyperLinksContainerStyle = {{
      marginTop : "10px",
      display : "flex",
      justifyContent : "flex-end"
    }}
    />
  );
};

export default SignUpForm;
