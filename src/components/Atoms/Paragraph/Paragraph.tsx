import { Typography } from "@mui/material";
import type { TypographyProps } from "@mui/material";

export interface ParagraphProps extends TypographyProps {
  label: string;
  paragraphStyle? : React.CSSProperties;
}

const Paragraph = ({
  label,
  variant = "body1",
  paragraphStyle,
  ...rest
}: ParagraphProps) => {
  return (
    <Typography variant={variant} sx={{...paragraphStyle}} {...rest}>
      {label}
    </Typography>
  );
};

export default Paragraph;