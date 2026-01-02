import { Typography } from "@mui/material";
import type { TypographyProps } from "@mui/material";

export interface ParagraphProps extends TypographyProps {
  label: string;
}

const Paragraph = ({
  label,
  variant = "body1",
  ...rest
}: ParagraphProps) => {
  return (
    <Typography variant={variant} {...rest}>
      {label}
    </Typography>
  );
};

export default Paragraph;
