
import styled, { keyframes, css } from "styled-components";

/* ================= Animations ================= */

const rotate = keyframes`
  to { transform: rotate(1turn); }
`;

const fill = keyframes`
  100% { background-size: 100% }
`;

const dots = keyframes`
  0%  { box-shadow: 20px 0 currentColor, -20px 0 #0002 }
  33% { box-shadow: 20px 0 currentColor, -20px 0 #0002 }
  66% { box-shadow: 20px 0 #0002, -20px 0 currentColor }
  100%{ box-shadow: 20px 0 #0002, -20px 0 currentColor }
`;

/* ================= Wrapper ================= */

export const Wrapper = styled.div<{ centered: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  ${({ centered }) =>
    centered &&
    css`
      width: 100%;
      min-height: 120px;
    `}
`;

/* ================= Loader Variants ================= */

export const Spinner = styled.div<{ size: number; color: string }>`
  width: ${({ size }) => size}px;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 6px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${({ color }) => color};
  animation: ${rotate} 1s linear infinite;
`;

export const ProgressBar = styled.div<{ color: string }>`
  width: 120px;
  height: 20px;
  border-radius: 20px;
  background:
    repeating-linear-gradient(135deg, ${({ color }) => color} 0 10px, #ffa516 0 20px)
      0/0% no-repeat,
    repeating-linear-gradient(135deg, #ddd 0 10px, #eee 0 20px)
      0/100%;
  animation: ${fill} 2s infinite;
`;

export const ConicSpinner = styled.div<{ size: number; color: string }>`
  width: ${({ size }) => size}px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: ${({ color }) => color};
  -webkit-mask:
    repeating-conic-gradient(#0000 0deg, #000 1deg 70deg, #0000 71deg 90deg),
    radial-gradient(farthest-side, #0000 calc(100% - 8px), #000 calc(100% - 8px));
  animation: ${rotate} 1s infinite;
`;

export const MaskedSpinner = styled.div<{ size: number; color: string }>`
  width: ${({ size }) => size}px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: ${({ color }) => color};
  --_m:
    conic-gradient(#0000 10%, #000),
    linear-gradient(#000 0 0) content-box;
  -webkit-mask: var(--_m);
  -webkit-mask-composite: source-out;
  animation: ${rotate} 1s linear infinite;
`;

export const Dots = styled.div<{ color: string }>`
  width: 15px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: currentColor;
  color: ${({ color }) => color};
  animation: ${dots} 1s infinite linear alternate;
`;

export const SegmentedSpinner = styled.div<{ size: number; color: string }>`
  width: ${({ size }) => size}px;
  aspect-ratio: 1;
  border-radius: 50%;
  padding: 1px;
  background: conic-gradient(#0000 10%, ${({ color }) => color}) content-box;
  -webkit-mask:
    repeating-conic-gradient(#0000 0deg, #000 1deg 20deg, #0000 21deg 36deg),
    radial-gradient(farthest-side, #0000 calc(100% - 8px), #000 calc(100% - 8px));
  animation: ${rotate} 1s infinite steps(10);
`;
