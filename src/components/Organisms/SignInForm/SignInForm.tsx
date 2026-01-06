import {Avatar,Box,Checkbox,Container,FormControlLabel,Grid,Typography} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { useState } from "react";
import { useFormik } from "formik";
import { createSigninValidationSchema } from "./SignInFormValidation";
import TextInput from "../../Atoms/TextInput/TextInput";
import Button from "../../Atoms/Button/Button";
import type { SignInFormProps } from "./SignInForm.type";
export const SignInForm = ({
  loading = false,
  onSubmit,
  onForgotPassword,
  onSignUp,
}: SignInFormProps) => {
  const [passVisible, setPassVisible] = useState(false);
  const formik = useFormik({
  initialValues: {
    email: "",
    password: "",
  },
  validationSchema: createSigninValidationSchema((key:string ): string => key),
  onSubmit,
});

  return (
    <Container maxWidth="xs">
      <Box
        mt={8}
        display="flex"
        flexDirection="column"
        alignItems="center"
      >
        <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography variant="h5" mb={2}>
          Sign In
        </Typography>
        <Box component="form" onSubmit={formik.handleSubmit} width="100%">             
          <TextInput
          label="Email Address *"
          name="email"
          type="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email ? formik.errors.email : undefined }
          fullWidth
/>
          <Box position="relative" mt={2}>
           <TextInput
              label="Password *"
              name="password"
              type={passVisible ? "text" : "password"}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password ? formik.errors.password : undefined}
              fullWidth
            />
            <Box
              onClick={() => setPassVisible(!passVisible)}
              sx={{
                position: "absolute",
                right: 16,
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                fontSize: "1.4rem",
              }}
            >
              {passVisible ? <IoMdEyeOff /> : <IoMdEye />}
            </Box>
          </Box>
          <FormControlLabel
            control={<Checkbox />}
            label="Remember Me"
            sx={{ mt: 1 }}
          />
          <Button
            type="submit"
            label="SIGN IN"
            disabled={loading}
            variant="contained"
            fullWidth
            sx={{
              mt: 2,
              height: "44px",
              fontWeight: 600,
            }}
          />
          <Grid
            container
            direction="column"
            alignItems="center"
            mt={2}
          >
            <Typography
              variant="body2"
              color="primary"
              sx={{ cursor: "pointer" }}
              onClick={onForgotPassword}
            >
              Forgot Password?
            </Typography>

            <Typography
              variant="body2"
              color="primary"
              sx={{ cursor: "pointer", mt: 1 }}
              onClick={onSignUp}
            >
              Don't have an account? Sign Up
            </Typography>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};
