import {Avatar,Button,TextField,FormControlLabel, Checkbox,Box,Typography,Container,Grid,Link,} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { IoMdEye, IoMdEyeOff } from 'react-icons/io';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useTranslation } from 'react-i18next';
import { createSigninValidationSchema } from '../../Organisms/SignInForm/SignInFormValidation';
import type { SignInFormProps } from '../SignInForm/SignInForm.type';

export const SignInForm = ({
  onSubmit,
  loading = false,
  onForgotPassword,
  onSignUp,
}: SignInFormProps) => {
  const { t } = useTranslation('signin');
  const [passVisible, setPassVisible] = useState(false);

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: createSigninValidationSchema(t),
    onSubmit,
  });

  return (
    <Container maxWidth="xs" sx={{
    fontFamily:
      'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  }}>
      <Box mt={8} display="flex" flexDirection="column" alignItems="center">
        <Avatar sx={{ m: 1,
            bgcolor: 'secondary.main',
         }}>
          <LockOutlinedIcon />
        </Avatar>

        <Typography variant="h5">{t('Sign In')}</Typography>

        <Box component="form" onSubmit={formik.handleSubmit} mt={2}>
          <TextField
            fullWidth
            label={t('Email Address')}
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
            margin="normal"
          />

          <Box position="relative">
            <TextField
              fullWidth
              label={t('Password')}
              name="password"
              type={passVisible ? 'text' : 'password'}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && Boolean(formik.errors.password)}
              helperText={formik.touched.password && formik.errors.password}
              margin="normal"
            />

            <Box
              onClick={() => setPassVisible(!passVisible)}
              sx={{ position: 'absolute', right: 16, top: 32, cursor: 'pointer' }}
            >
              {passVisible ? <IoMdEyeOff /> : <IoMdEye />}
            </Box>
          </Box>

          <FormControlLabel
            control={<Checkbox />}
            label={t('Remember Me')}
          />

          <Button
            fullWidth
            type="submit"
            variant="contained"
            disabled={loading}
            sx={{ mt: 2 }}
          >
            {t('sign In')}
          </Button>

          <Grid container direction="column" alignItems="center" mt={2}>
            <Link onClick={onForgotPassword} sx={{ cursor: 'pointer' }}>
              {t('Forgot Password')}
            </Link>

            <Link onClick={onSignUp} sx={{ cursor: 'pointer', mt: 1,     fontSize: '1.1rem',  }}>
              {t("Don't have an account? Sign Up")}
            </Link>
          </Grid>
          
        </Box>
      </Box>
    </Container>
  );
};
