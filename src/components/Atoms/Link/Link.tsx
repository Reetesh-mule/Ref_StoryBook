import styled from "styled-components";
import type { CSSProperties, ReactNode, AnchorHTMLAttributes } from "react";
export type LinkTarget = "_self" | "_blank";
export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  label?: string;
  children?: ReactNode;
  href: string;
  target?: LinkTarget;
  disabled?: boolean;
  underline?: boolean;
  color?: string;
  hoverColor?: string;
  fontSize?: string;
  fontWeight?: string; 
  margin?: string;
  linkStyle?: CSSProperties;
  tooltip?: string;
}
const StyledLink = styled.a<{
  $color: string;
  $hoverColor: string;
  $fontSize: string;
  $fontWeight: string;
  $margin: string;
  $underline: boolean;
  $disabled: boolean;
}>`
  font-size: ${({ $fontSize }) => $fontSize};
  font-weight: ${({ $fontWeight }) =>
    $fontWeight ? parseInt($fontWeight, 10) : 400};
  color: ${({ $color }) => $color};
  margin: ${({ $margin }) => $margin};
  text-decoration: ${({ $underline }) => ($underline ? "underline" : "none")};
  display: inline-block;
  font-family: system-ui, -apple-system, BlinkMacSystemFont,
    "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  cursor: ${({ $disabled }) => ($disabled ? "not-allowed" : "pointer")};
  pointer-events: ${({ $disabled }) => ($disabled ? "none" : "auto")};
  opacity: ${({ $disabled }) => ($disabled ? 0.6 : 1)};

  &:hover,
  &:focus {
    color: ${({ $hoverColor }) => $hoverColor};
    text-decoration: underline;
    outline: none;
  }
`;

const Link = ({
  label,
  children,
  href,
  target = "_self",
  disabled = false,
  underline = false,
  color = "#004687",
  hoverColor = "#002d5b",
  fontSize = "1rem",
  fontWeight = "400",
  margin = "0",
  linkStyle,
  tooltip,
  ...rest
}: LinkProps) => {
  return (
    <StyledLink
      href={disabled ? undefined : href || "#"}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      title={tooltip}
      style={linkStyle}
      $color={color}
      $hoverColor={hoverColor}
      $fontSize={fontSize}
      $fontWeight={fontWeight}
      $margin={margin}
      $underline={underline}
      $disabled={disabled}
      {...rest}
    >
      {children ?? label}
    </StyledLink>
  );
};

export default Link;
