import styled from 'styled-components';

interface HeadingProps {
  children: React.ReactNode;
}

const StyledHeading = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  color: #004687;
  margin-bottom: 2rem;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;

  @media (max-width: 600px) {
    font-size: 2rem;
  }
`;

const Heading = ({ children }: HeadingProps) => {
  return <StyledHeading>{children}</StyledHeading>;
};

export default Heading;
