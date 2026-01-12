import { Box, Tooltip } from "@mui/material";
import type {CSSProperties,ImgHTMLAttributes,KeyboardEvent} from "react";
import { MUI_ICON_MAP, type MuiIconName } from "./mui-icons.map";
export interface IconProps {
  iconName?: MuiIconName;
  src?: string;
  size?: number;
  color?: string;
  backgroundColor?: string;
  shape?: "none" | "circle" | "square";
  variant?: "default" | "primary" | "success" | "warning" | "error";
  onClick?: () => void;
  href?: string;
  target?: "_self" | "_blank";
  tooltip?: string;
  fallbackIconName?: MuiIconName;
  clickable?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  style?: CSSProperties;
  imgProps?: ImgHTMLAttributes<HTMLImageElement>;
  [key: string]: unknown;
}

const VARIANT_COLOR_MAP: Record<
  NonNullable<IconProps["variant"]>,
  string
> = {
  default: "inherit",
  primary: "#1976d2",
  success: "#2e7d32",
  warning: "#ed6c02",
  error: "#d32f2f",
};

const Icon = ({
  iconName,
  src,
  size = 24,
  color,
  backgroundColor = "transparent",
  shape = "none",
  variant = "default",
  clickable = false,
  disabled = false,
  ariaLabel,
  style,
  imgProps,
  onClick,
  href,
  target = "_self",
  tooltip,
  fallbackIconName,
  ...rest
}: IconProps) => {
  const IconComponent = iconName ? MUI_ICON_MAP[iconName] : null;
  const FallbackIcon = fallbackIconName
    ? MUI_ICON_MAP[fallbackIconName]
    : null;

  const finalColor = color ?? VARIANT_COLOR_MAP[variant];
  const isInteractive = clickable || !!onClick || !!href;

  const handleKeyPress = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (disabled) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick?.();
    }
  };

  const content = (
    <Box
      component={href ? "a" : "span"}
      href={href}
      target={href ? target : undefined}
      display="inline-flex"
      alignItems="center"
      justifyContent="center"
      width={size}
      height={size}
      bgcolor={backgroundColor}
      borderRadius={shape === "circle" ? "50%" : shape === "square" ? 6 : 0}
      sx={{
        cursor: isInteractive ? "pointer" : "default",
        opacity: disabled ? 0.5 : 1,
        textDecoration: "none",
      }}
      role="img"
      aria-label={ariaLabel}
      tabIndex={isInteractive && !disabled ? 0 : -1}
      onClick={disabled ? undefined : onClick}
      onKeyDown={handleKeyPress}
      style={style}
      {...rest}
    >
      {IconComponent && !src && (
        <IconComponent sx={{ fontSize: size, color: finalColor }} />
      )}
      {src && (
        <img
          src={src}
          alt={ariaLabel}
          width={size}
          height={size}
          style={{ objectFit: "contain" }}
          onError={(e) => {
            if (!FallbackIcon) return;
            e.currentTarget.style.display = "none";
          }}
          {...imgProps}
        />
      )}
      {src && FallbackIcon && (
        <FallbackIcon sx={{ fontSize: size, color: finalColor }} />
      )}
    </Box>
  );
  return tooltip ? <Tooltip title={tooltip}>{content}</Tooltip> : content;
};

export default Icon;
