import React from "react";
import { Typography } from "@mui/material";
import type { TypographyProps } from "@mui/material";

export interface HeadingProps
  extends Omit<TypographyProps, "children"> {
  label: string;
  headingStyle?: React.CSSProperties;
}

const Heading: React.FC<HeadingProps> = ({
  variant = "h1",
  label,
  headingStyle,
  ...rest
}) => {
  return (
    <Typography variant={variant} sx={headingStyle} {...rest}>
      {label}
    </Typography>
  );
};

export default Heading;