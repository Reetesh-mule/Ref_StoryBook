import React from "react";
import { Typography } from "@mui/material";
import type { TypographyProps } from "@mui/material";

export interface HeadingProps extends TypographyProps {
  label: string;
}

const Heading: React.FC<HeadingProps> = ({
  variant = "h1",
  label,
  sx,
  ...rest
}) => {
  return (
    <Typography
      variant={variant}
      sx={{
        ...sx,
      }}
      {...rest}
    >
      {label}
    </Typography>
  );
};

export default Heading;
