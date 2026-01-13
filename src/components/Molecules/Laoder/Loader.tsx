import Paragraph from "../../Atoms/Paragraph/Paragraph";
import type { LoaderProps } from "./Loader.type";
import {
  Wrapper,
  Spinner,
  ProgressBar,
  ConicSpinner,
  MaskedSpinner,
  Dots,
  SegmentedSpinner,
} from "./Loader.styles";

const Loader = ({
  variant = "spinner",
  size = 50,
  color = "#3498db",
  message = "Loading...",
  showMessage = true,
  centered = true,
}: LoaderProps) => {
  const renderLoader = () => {
    switch (variant) {
      case "progressBar":
        return <ProgressBar color={color} />;
      case "conicSpinner":
        return <ConicSpinner size={size} color={color} />;
      case "maskedSpinner":
        return <MaskedSpinner size={size} color={color} />;
      case "dots":
        return <Dots color={color} />;
      case "segmentedSpinner":
        return <SegmentedSpinner size={size} color={color} />;
      default:
        return <Spinner size={size} color={color} />;
    }
  };

  return (
    <Wrapper centered={centered}>
      {renderLoader()}
      {showMessage && (
        <Paragraph label={message} fontSize="16px" mt="16px" />
      )}
    </Wrapper>
  );
};

export default Loader;
