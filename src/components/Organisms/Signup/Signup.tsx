import { Box, Container, Grid } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { useState } from "react";

import Heading from "../../Atoms/Heading/Heading";
import TextInput from "../../Atoms/TextInput/TextInput";
import Button from "../../Atoms/Button/Button";
import Link from "../../Atoms/Link/Link";

interface SignupProps {
  onSubmit?: (data: SignupFormState) => void;

  containerSx?: object;
  lockIconSx? :object;
  headingSx? : object;
  buttonSx?: object;
  inputSx?: object;
  hyperLinkLabel? : string,
  hyperLinkSx? : object,
}

interface SignupFormState {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

const Signup: React.FC<SignupProps> = ({
  onSubmit, 
  containerSx,
  headingSx, 
  buttonSx, 
  lockIconSx, 
  inputSx,
  hyperLinkLabel = "Already have an account? Sign In",
  hyperLinkSx,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState<SignupFormState>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange =
    (field: keyof SignupFormState) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm({ ...form, [field]: e.target.value });
    };

  const handleSubmit = () => {
    onSubmit?.(form);
  };

  return (
    <Container maxWidth="xs" sx={{...containerSx}}>
      <Box
        sx={{
          marginTop: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Avatar sx={{ mb: 1, bgcolor: "secondary.main" , ...lockIconSx}}>
          <LockOutlinedIcon />
        </Avatar>

        <Heading variant="h5" label="Sign Up" sx={{...headingSx}}/>

        <Box sx={{ mt: 3, width: "100%" }}>
          <Grid container spacing={2}>
            <Grid size={{xs:12, sm:6}}>
              <TextInput
                name="firstName"
                label="First Name"
                value={form.firstName}
                onChange={handleChange("firstName")}
                sx={{...inputSx}}
              />
            </Grid>

            <Grid  size={{xs:12, sm:6}}>
              <TextInput
                name="lastName"
                label="Last Name"
                value={form.lastName}
                onChange={handleChange("lastName")}
                sx={{...inputSx}}
              />
            </Grid>

            <Grid size={{xs:12}}>
              <TextInput
                name="email"
                type="email"
                label="Email"
                value={form.email}
                onChange={handleChange("email")}
                sx={{...inputSx}}
              />
            </Grid>

            <Grid  size={{xs:12}} sx={{ position: "relative" }}>
              <TextInput
                name="password"
                type={showPassword ? "text" : "password"}
                label="Password"
                value={form.password}
                onChange={handleChange("password")}
                sx={{...inputSx}}
              />

              <Box
                onClick={() => setShowPassword(!showPassword)}
                sx={{
                  position: "absolute",
                  right: "12px",
                  top: "18px",
                  cursor: "pointer",
                  fontSize: "1.5rem",
                }}
                data-testid="toggle-password"
              >
                {showPassword ? <IoMdEyeOff /> : <IoMdEye />}
              </Box>
            </Grid>
          </Grid>

          <Button
            label={"Sign Up"}
            onClick={handleSubmit}
            sx={{ mt: 3, width: "100%", backgroundColor: "#1976d2", color: "#fff", ...buttonSx }}
          />

          <Box >
            <Link label={hyperLinkLabel} href="#" 
              sx={{ mt: 2, textAlign: "center", color:"none", ...hyperLinkSx}}
            />
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default Signup;
