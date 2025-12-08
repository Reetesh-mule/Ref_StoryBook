import { Box, Container, Button } from '@mui/material';
import styled from 'styled-components';
import hrFeature from '../../../assets/Core-HR.png'
import { FaCheck } from 'react-icons/fa';

const ButtonContainer = styled(Box)`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin: 20px 0;
`;

const StyledButton = styled(Button)`
  && {
    background-color: white;
    color: black;
    font-size: 1.1rem;
    font-weight: medium;
    margin:10px;
    border-radius: 30px;
    padding: 16px 30px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    text-transform: none;

    &:hover {
      background-color: #720e9e;
      color: white;
      
    }
  }
`;

const ResponsiveBox = styled(Box)`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 60px;

  @media (max-width: 900px) {
    flex-direction: column;
    padding: 40px;
    text-align: center;
  }
`;

const ImageContainer = styled(Box)`
  img {
    max-width: 100%;
    height: auto;
    border-radius: 10px;
  }

  @media (max-width: 900px) {
    margin-bottom: 20px;
  }
`;

const TextContainer = styled(Box)`
  max-width: 600px;

  @media (max-width: 900px) {
    max-width: 100%;
  }
`;

const Heading = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  color: #004687;
  margin-bottom: 3rem;

  @media (max-width: 600px) {
    font-size: 2rem;
  }
`;

const Paragraph = styled.p`
  font-size: 1.2rem;
  line-height: 1.4;
  color: #555;

  @media (max-width: 600px) {
    font-size: 1rem;
  }
  `;

    const Content = styled.p`
     font-size:1.2rem
      display:flex;
      justify-content:space-between;
      align-items:center;
      `
      const ContentA = styled.a`
         font-size:1.2rem;
      `
      const Strong = styled.strong`
         color:#6050DC;
         font-size:20px;
         padding:3px;`
      

function HrFeatures() {
    return (
        <>
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '80px', marginBottom: '30px' }}>
                <Container sx={{ backgroundColor: '#0066b2', padding: '30px 50px', borderRadius: '8px' }}>
                    <ButtonContainer>
                        <StyledButton>FASTEST</StyledButton>
                        <StyledButton>AI INTEGRATION</StyledButton>
                        <StyledButton>QUICK CHAT SUPPORT</StyledButton>
                        <StyledButton>EASY TO USE</StyledButton>
                    </ButtonContainer>
                </Container>
            </Box>
            <ResponsiveBox>
                <ImageContainer>
                    <img src={hrFeature} alt="HR Feature Illustration" />
                </ImageContainer>
                <TextContainer>
                    <Heading>Core HR Simplified</Heading>
                    <Paragraph>
                        Say goodbye to manual HR tasks and hello to HR automation. Get smarter and more efficient software with features designed to free you from administrative work.
                    </Paragraph>
                    <Content>
                     <FaCheck style={{color:'green'}}/> <Strong>An employee database that scales</Strong>
                    </Content>
                    <Content>
                     <FaCheck style={{color:'green'}}/> <Strong >Efficient employee case management</Strong>
                    </Content>
                    <Content>
                     <FaCheck style={{color:'green'}}/> <Strong>Smart Hr Workflow</Strong>
                    </Content>
                    <Content>
                     <FaCheck style={{color:'green'}}/> <Strong>Insightful analytics</Strong>
                    </Content>
                    <ContentA>
                      <a href="#">Learn More</a>
                    </ContentA>
                </TextContainer>

            </ResponsiveBox>

        </>

    );
}

export default HrFeatures;



