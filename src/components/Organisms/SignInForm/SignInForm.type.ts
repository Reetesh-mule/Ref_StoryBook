export interface SignInFormValues {
  email: string;
  password: string;
}

export interface SignInFormProps {
  onSubmit: (values: SignInFormValues) => void;
  loading?: boolean;
  onForgotPassword?: () => void;
  onSignUp?: () => void;
}
