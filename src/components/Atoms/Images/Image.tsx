
import styled from "styled-components";

export type ImageFit = "contain" | "cover" | "fill" | "none" | "scale-down";

export interface ImageProps {

  src: string;
  alt: string;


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

  testId?: string;


  onClick?: () => void;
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
`;

const Image = ({
  src,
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

  testId = "image",
  onClick,
}: ImageProps) => {
  return (
    <StyledImage
      data-testid={testId}
      src={src}
      alt={alt}
      loading={lazy ? "lazy" : "eager"}
      draggable={draggable}
      onClick={onClick}
      $width={width}
      $height={height}
      $maxWidth={maxWidth}
      $maxHeight={maxHeight}
      $aspectRatio={aspectRatio}
      $borderRadius={borderRadius}
      $objectFit={objectFit}
      $opacity={opacity}
      $margin={margin}
    />
  );
};

export default Image;