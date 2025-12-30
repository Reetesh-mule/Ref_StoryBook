import { Box } from "@mui/material";
import type { ReactNode, KeyboardEvent } from "react";

export interface IconProps {
  icon: ReactNode;
  size?: number;
  color?: string;
  backgroundColor?: string;
  shape?: "none" | "circle" | "square";

  ariaLabel?: string;
  decorative?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "success" | "error" | "info" | "warning";
}

const variantColors = {
  success: "#2e7d32",
  error: "#d32f2f",
  info: "#0288d1",
  warning: "#ed6c02",
};

const Icon = ({
  icon,
  size = 16,
  color,
  backgroundColor,
  shape = "none",
  ariaLabel,
  decorative = false,
  onClick,
  disabled = false,
  variant,
}: IconProps) => {
  const finalColor = color ?? (variant ? variantColors[variant] : "#2e7d32");

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!onClick || disabled) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <Box
      role="img"
      aria-label={!decorative ? ariaLabel : undefined}
      aria-hidden={decorative}
      tabIndex={onClick && !disabled ? 0 : -1}
      onClick={!disabled ? onClick : undefined}
      onKeyDown={handleKeyDown}
      sx={{
        width: size,
        height: size,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size,
        color: finalColor,
        backgroundColor,
        borderRadius:
          shape === "circle"
            ? "50%"
            : shape === "square"
            ? "4px"
            : 0,
        cursor: onClick && !disabled ? "pointer" : "default",
        opacity: disabled ? 0.4 : 1,
        pointerEvents: disabled ? "none" : "auto",

        "& svg": {
          width: size,
          height: size,
        },
      }}
    >
      {icon}
    </Box>
  );
};

export default Icon;
