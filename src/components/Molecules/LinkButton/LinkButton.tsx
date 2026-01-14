import React from "react";
import Button from "../../Atoms/Button/Button";
import Link from "../../Atoms/Link/Link";
import type { LinkButtonProps } from "./LinkButton.types";

const COLOR_MAP = {
  primary: {
    bg: "#1976d2",
    hover: "#115293",
    text: "#ffffff",
  },
  secondary: {
    bg: "#9c27b0",
    hover: "#6d1b7b",
    text: "#ffffff",
  },
  danger: {
    bg: "#d32f2f",
    hover: "#9a0007",
    text: "#ffffff",
  },
};

const LinkButton: React.FC<LinkButtonProps> = ({
  href,
  label,
  disabled = false,
  target = "_blank",
  color = "primary",
  customColor,
  customHoverColor,
  wrapperStyle,
  linkStyle,
  buttonStyle,
}) => {
  if (!href) return null;

  const resolvedBg = customColor ?? COLOR_MAP[color].bg;
  const resolvedHover = customHoverColor ?? COLOR_MAP[color].hover;
  const resolvedText = COLOR_MAP[color].text;

  const finalButtonStyle = {
    backgroundColor: resolvedBg,
    color: resolvedText,
    hoverBg: resolvedHover,
    textTransform: "none",
    fontSize: "0.9rem",
    px: 3,
    py: 1,
    borderRadius: "8px",
    ...buttonStyle,
  };

  if (disabled) {
    return (
      <div style={wrapperStyle}>
        <Button label={label} disabled sx={finalButtonStyle} />
      </div>
    );
  }

  return (
    <div style={wrapperStyle}>
      <Link
        href={href}
        target={target}
        linkStyle={{ display: "inline-block", ...linkStyle }}
      >
        <Button
          label={label}
          sx={finalButtonStyle}
          aria-label={label}
        />
      </Link>
    </div>
  );
};

export default LinkButton;
