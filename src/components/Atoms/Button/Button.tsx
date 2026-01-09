import { Button as MuiButton } from "@mui/material";
import type { ButtonProps as MuiButtonProps } from "@mui/material";
import type { SxProps, Theme } from "@mui/system";

export interface ButtonProps extends MuiButtonProps {
  label: string;
  sx?: SxProps<Theme> & {
    hoverBg?: string;
    hoverColor?: string;
  };
}

const Button: React.FC<ButtonProps> = ({
  label,
  sx,
  ...props
}) => {
  const { hoverBg, hoverColor, ...restSx } = sx || {};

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
