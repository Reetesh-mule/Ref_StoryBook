import { styled, keyframes } from "styled-components";
import Paragraph from "../../Atoms/Paragraph/Paragraph";

export interface LoadingIndicatorProps {
  message?: string;
  size?: number;
  color?: string;
  showMessage?: boolean;
  centered?: boolean;
}

const rotate = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const Wrapper = styled.div<{ centered: boolean }>`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;

  ${({ centered }) =>
    centered &&
    `
    width: 100%;
  `}
`;

const Spinner = styled.div<{ size: number; color: string }>`
  width: ${({ size }) => size}px;
  height: ${({ size }) => size}px;
  border: 6px solid rgba(0, 0, 0, 0.1);
  border-left-color: ${({ color }) => color};
  border-radius: 50%;
  animation: ${rotate} 1s linear infinite;
`;

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({
  message = "Loading...",
  size = 60,
  color = "#3498db",
  showMessage = true,
  centered = true,
}) => {
  return (
    <Wrapper centered={centered}>
      <Spinner size={size} color={color} />
      {showMessage && (
        <div style={{ marginTop: "16px", textAlign: "center" }}>
          <Paragraph label={message} fontSize="16px" />
        </div>
      )}
    </Wrapper>
  );
};

export default LoadingIndicator;
