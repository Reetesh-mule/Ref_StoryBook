import React from "react";

export interface ButtonProps {
  label: string;

  // New props for dynamic styling
  backgroundColor?: string;
  border?: string,
  margin?: string,
  color?: string;
  hoverBg?: string;
  hoverColor?: string;
  padding?: string;
  borderRadius?: string;
  fontSize?: string;
  fontWeight?: string;

  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({
  label,
  border = "",
  margin,
  backgroundColor = "",
  color = "#000",
  hoverBg = "#000",
  hoverColor = "#fff",
  padding = "16px 30px",
  borderRadius = "",
  fontSize = "16px",
  fontWeight = "500",
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor,
        color,
        padding,
        borderRadius,
        border,
        cursor: "pointer",
        fontSize,
        fontWeight,
        transition: "0.3s",
        margin
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = hoverBg;
        e.currentTarget.style.color = hoverColor;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = backgroundColor;
        e.currentTarget.style.color = color;
      }}
    >
      {label}
    </button>
  );
};

export default Button;
