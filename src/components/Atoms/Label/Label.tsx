
import React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

export interface LabelProps {
  text: string;
  htmlFor?: string;
  required?: boolean;
  disabled?: boolean;
  sx?: object;
}

const Label: React.FC<LabelProps> = ({
  text,
  htmlFor,
  required = false,
  disabled = false,
  sx,
}) => {
  return (
    <Box component="label" htmlFor={htmlFor}>
      <Typography
        variant="body2"
        sx={{
          fontWeight: 500,
          color: disabled ? "text.disabled" : "text.primary",
          display: "inline-flex",
          alignItems: "center",
          gap: "4px",
          ...sx,
        }}
      >
        {text}
        {required && (
          <Typography component="span" color="error">
            *
          </Typography>
        )}
      </Typography>
    </Box>
  );
};

export default Label;