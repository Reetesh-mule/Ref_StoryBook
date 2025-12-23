import styled from 'styled-components';

interface TextProps {
  children: React.ReactNode;
}

const StyledText = styled.p`
  font-size: 1.2rem;
  line-height: 1.6;
  color: #555;
  margin-bottom: 1.5rem;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;

  @media (max-width: 600px) {
    font-size: 1rem;
  }
`;

const Text = ({ children }: TextProps) => {
  return <StyledText>{children}</StyledText>;
};

export default Text;
