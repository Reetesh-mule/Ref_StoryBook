import Stack from "@mui/material/Stack";
import LinearProgress from "@mui/material/LinearProgress";

export interface LinearProgressBarProps {
  variant?: "determinate" | "indeterminate";

  value?: number;

  color?: "primary" | "secondary" | "success" | "error" | "info" | "warning" | "inherit";

  height?: number;

  spacing?: number;

  multiple?: boolean;
}

const LinearProgressBar: React.FC<LinearProgressBarProps> = ({
  variant = "indeterminate",
  value = 0,
  color = "primary",
  height = 6,
  spacing = 2,
  multiple = false,
}) => {
  const bars = multiple ? [color, "success", "secondary"] : [color];

  return (
    <Stack spacing={spacing}>
      {bars.map((barColor, index) => (
        <LinearProgress
          key={index}
          variant={variant}
          value={variant === "determinate" ? value : undefined}
          color={barColor as any}
          sx={{
            height,
            borderRadius: 4,
          }}
        />
      ))}
    </Stack>
  );
};

export default LinearProgressBar;
