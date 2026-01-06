// signin.validation.ts
import * as yup from "yup";

export const createSigninValidationSchema = (
  t: (key: string) => string
) =>
  yup.object({
    email: yup
      .string()
      .email(t("validation.emailValidation"))
      .required(t("Email is required")),

    password: yup
      .string()
      .min(8, t("validation.passwordValidation"))
      .required(t("Password is required")),
  });
