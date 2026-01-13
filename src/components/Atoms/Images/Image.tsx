import styled from "styled-components";
import type { CSSProperties } from "react";
export type ImageFit =
  | "contain"
  | "cover"
  | "fill"
  | "none"
  | "scale-down";
export interface ImageProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  width?: string;
  height?: string;
  maxWidth?: string;
  maxHeight?: string;
  aspectRatio?: string;
  borderRadius?: string;
  objectFit?: ImageFit;
  opacity?: number;
  margin?: string;
  lazy?: boolean;
  draggable?: boolean;
  clickable?: boolean;
  srcSet?: string;
  sizes?: string;
  testId?: string;
  style?: CSSProperties;
  onClick?: () => void;
  onLoad?: () => void;
  onError?: () => void;
}
const StyledImage = styled.img<{
  $width?: string;
  $height?: string;
  $maxWidth?: string;
  $maxHeight?: string;
  $aspectRatio?: string;
  $borderRadius?: string;
  $objectFit?: ImageFit;
  $opacity?: number;
  $margin?: string;
  $clickable?: boolean;
}>`
  width: ${({ $width }) => $width || "auto"};
  height: ${({ $height }) => $height || "auto"};
  max-width: ${({ $maxWidth }) => $maxWidth || "100%"};
  max-height: ${({ $maxHeight }) => $maxHeight || "auto"};
  aspect-ratio: ${({ $aspectRatio }) => $aspectRatio || "auto"};
  border-radius: ${({ $borderRadius }) => $borderRadius || "0"};
  object-fit: ${({ $objectFit }) => $objectFit || "contain"};
  opacity: ${({ $opacity }) => $opacity ?? 1};
  margin: ${({ $margin }) => $margin || "0"};
  display: block;
  cursor: ${({ $clickable }) => ($clickable ? "pointer" : "default")};
`;
const Image = ({
  src,
  fallbackSrc,
  alt,
  width,
  height,
  maxWidth = "100%",
  maxHeight,
  aspectRatio,
  borderRadius = "0",
  objectFit = "contain",
  opacity = 1,
  margin,
  lazy = true,
  draggable = false,
  clickable = false,
  srcSet,
  sizes,
  testId = "image",
  style,
  onClick,
  onLoad,
  onError,
}: ImageProps) => {
  const handleError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    if (fallbackSrc) {
      e.currentTarget.src = fallbackSrc;
    }
    onError?.();
  };
  return (
    <StyledImage
      data-testid={testId}
      src={src}
      alt={alt}
      srcSet={srcSet}
      sizes={sizes}
      loading={lazy ? "lazy" : "eager"}
      draggable={draggable}
      onClick={onClick}
      onLoad={onLoad}
      onError={handleError}
      style={style}
      role="img"
      aria-label={alt}
      $width={width}
      $height={height}
      $maxWidth={maxWidth}
      $maxHeight={maxHeight}
      $aspectRatio={aspectRatio}
      $borderRadius={borderRadius}
      $objectFit={objectFit}
      $opacity={opacity}
      $margin={margin}
      $clickable={clickable}
    />
  );
};

export default Image;
