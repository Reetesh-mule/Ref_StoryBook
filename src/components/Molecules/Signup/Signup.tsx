import {
  Box,
  Button,
  Container,
  createTheme,
  CssBaseline,
  Grid,
  ThemeProvider,
} from "@mui/material";
import AnchorLink from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import type{ TypographyProps } from '@mui/material/Typography';
import Avatar from "@mui/material/Avatar";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Heading from "../../Atoms/Heading/Heading";
import TextInput from "../../Atoms/TextInput/TextInput";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { useState } from "react";
import Link from "../../Atoms/LinkTag/Link";

function Copyright(props: TypographyProps) {
  return (
    <Typography
      variant="body2"
      color="text.secondary"
      align="center"
      {...props}
    >
      {('Copyright ©')}
      <AnchorLink color="inherit" href="https://mui.com/">
         Techneutron Pvt.Ltd.
      </AnchorLink>{' '}
      {new Date().getFullYear()}
      {'.'}
    </Typography>
  );
}

const defaultTheme = createTheme();

function Signup() {
    const [passVisible, setPassVisible] = useState(false);

    const handlePasswordVisibility = () => {
  setPassVisible(!passVisible);
};

  return (
    <>
      <ThemeProvider theme={defaultTheme}>
        <Container component="main" maxWidth="xs">
          <CssBaseline />
          <Box
            sx={{
              marginTop: 8,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
              <LockOutlinedIcon />
            </Avatar>

            <Heading typeHeading="h5" label="Sign Up" />

            <Box sx={{ mt: 3 }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextInput labelName="First Name" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextInput labelName="Last Name" />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextInput labelName="email" />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                      position: "relative",
                    }}
                  >
                    <TextInput labelName="password" />
                    <div
                      data-testid="toggle-password-visibility"
                      onClick={() => handlePasswordVisibility()}
                      style={{
                        width: "2rem",
                        fontSize: "2rem",
                        position: "absolute",
                        zIndex: "2",
                        textAlign: "center",
                        height: "auto",
                        right: "1rem",
                        top: "0.25rem",
                      }}
                    >
                      {!passVisible ? <IoMdEye /> : <IoMdEyeOff />}
                    </div>
                  </div>
                </Grid>
              </Grid>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2 }}
              >
                {"Sign Up"}
              </Button>
              <Grid container justifyContent="flex-end">
                <Grid>
                  <Link label="Already have an account? Sign In" src="#" />
                </Grid>
              </Grid>
            </Box>
          </Box>
          <Copyright sx={{ mt: 5 }} />
        </Container>
      </ThemeProvider>
    </>
  );
}
export default Signup;
