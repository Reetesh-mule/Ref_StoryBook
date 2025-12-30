// interface CakeImageProps {
//     src: string;
//     alt?: string;
//     size?: string;
//     margin?: string;
// }

// const CakeImage = ({
//     src,
//     alt = "Birthday Cake",
//     size = "1.5625rem",
//     margin = "0 0.3125rem",
// }: CakeImageProps) => {
//     return (
//         <img
//             src={src}
//             alt={alt}
//             style={{
//                 width: size,
//                 height: size,
//                 margin,
//                 display: "inline-block",
//             }}
//         />
//     );
// };

// export default CakeImage;
// CakeImage.tsx
//----------------------------------------------------
// import React from "react";

// export type CakeImageProps = {
//   src: string;
//   alt?: string;

//   /** size shortcut (applies to both width & height) */
//   size?: string;

//   /** override size if needed */
//   width?: string;
//   height?: string;

//   margin?: string;
//   borderRadius?: string;

//   objectFit?: "contain" | "cover" | "fill";
//   onClick?: () => void;
// };

// const CakeImage = ({
//   src,
//   alt = "Cake Image",
//   size = "1.5625rem",
//   width,
//   height,
//   margin = "0",
//   borderRadius = "0",
//   objectFit = "contain",
//   onClick,
// }: CakeImageProps) => {
//   return (
//     <img
//       src={src}
//       alt={alt}
//       onClick={onClick}
//       style={{
//         width: width || size,
//         height: height || size,
//         margin,
//         borderRadius,
//         objectFit,
//         cursor: onClick ? "pointer" : "default",
//         display: "inline-block",
//       }}
//     />
//   );
// };

// export default CakeImage;
//---------------------------------------------
import styled from "styled-components";

export type ImageFit = "contain" | "cover" | "fill" | "none" | "scale-down";

export interface ImageProps {
  /** Required */
  src: string;
  alt: string;

  /** Size & layout */
  width?: string;
  height?: string;
  maxWidth?: string;
  maxHeight?: string;
  aspectRatio?: string;

  /** Style */
  borderRadius?: string;
  objectFit?: ImageFit;
  opacity?: number;
  margin?: string;

  /** Behavior */
  lazy?: boolean;
  draggable?: boolean;

  /** Testing */
  testId?: string;

  /** Events */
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
