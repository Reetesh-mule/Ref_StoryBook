import styled from 'styled-components';
import type  { ReactNode } from 'react';

interface IconTextProps {
  icon: ReactNode;
  text: string;
}

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1rem;

  svg {
    margin-right: 10px;
    color: green;
  }
`;

const Text = styled.strong`
  color: #6050dc;
  font-size: 1.2rem;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
`;

const IconText = ({ icon, text }: IconTextProps) => {
  return (
    <Wrapper>
      {icon}
      <Text>{text}</Text>
    </Wrapper>
  );
};

export default IconText;
