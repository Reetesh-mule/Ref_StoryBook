import styled from 'styled-components';

interface LinkProps {
  label: string;
  href: string;
}

const StyledLink = styled.a`
  font-size: 1.2rem;
  color: #004687;
  text-decoration: none;
  margin-top: 1.5rem;
  display: inline-block;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;

  &:hover {
    text-decoration: underline;
  }
`;

const Link = ({ label, href }: LinkProps) => {
  return <StyledLink href={href}>{label}</StyledLink>;
};

export default Link;
