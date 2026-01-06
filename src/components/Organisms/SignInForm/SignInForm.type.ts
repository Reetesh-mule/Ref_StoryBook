export interface SignInFormValues {
  email: string;
  password: string;
}

export interface SignInFormProps {
  loading?: boolean;
  onSubmit: (values: SignInFormValues) => void;
  onForgotPassword?: () => void;
  onSignUp?: () => void;
}
