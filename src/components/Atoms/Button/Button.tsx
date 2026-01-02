import { Button as MuiButton } from "@mui/material";
import type { ButtonProps as MuiButtonProps } from "@mui/material";

export interface ButtonProps extends MuiButtonProps {
  label: string;
}

const Button = ({
  label,
  variant = "contained",
  ...rest
}: ButtonProps) => {
  return (
    <MuiButton variant={variant} {...rest}>
      {label}
    </MuiButton>
  );
};

export default Button;
