import React from "react";
import { Typography} from "@mui/material";
import type { TypographyProps } from "@mui/material";

export interface HeadingH1Props {
  label?: string;
  typeHeading: TypographyProps["variant"];
  color? : string,
  fontSize? : string,
  fontWeight? : string,
  fontFamily? : string,
  fontStyle? : string,
  margin? : string
}

const Heading: React.FC<HeadingH1Props> = ({
  label,
  typeHeading ,
  color,
  fontSize,
  margin,
  fontWeight
}) => {
  return (
    <Typography
      variant={typeHeading}
      style={{
        color,
        fontSize,
        margin,
        fontWeight,
      }}
    >
      {label}
    </Typography>
  );
};

export default Heading;
