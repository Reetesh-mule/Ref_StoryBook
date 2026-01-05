import { Button as MuiButton } from "@mui/material";

interface ButtonProps {
  label: string;
  sx?: {
    backgroundColor?: string;
    color?: string;
    hoverBg?: string;
    hoverColor?: string;
    [key: string]: any;
  };
  onClick?: () => void;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ label, sx = {}, ...props }) => {
  const {
    hoverBg,
    hoverColor,
    ...restSx
  } = sx;

  return (
    <MuiButton
      {...props}
      sx={{
        ...restSx,
        ...(hoverBg || hoverColor
          ? {
              "&:hover": {
                backgroundColor: hoverBg,
                color: hoverColor,
              },
            }
          : {}),
      }}
    >
      {label}
    </MuiButton>
  );
};

export default Button;
