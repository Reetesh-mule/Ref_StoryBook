import { Box } from '@mui/material';
import styled from 'styled-components';
import Heading from '../../Atoms/Heading/Heading';
import Text from '../../Atoms/Text/Text';
import FeatureList from '../../Molecules/FeatureList/FeatureList';
import Link from '../../Atoms/Link/Link';

interface PerformanceManagementProps {
  title: string;
  description: string;
  features: string[];
  image: string;
}

const ResponsiveBox = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 60px;

  @media (max-width: 900px) {
    flex-direction: column;
    padding: 40px;
    text-align: center;
  }
`;

const TextContainer = styled(Box)`
  flex: 1;
  padding: 20px;

  @media (max-width: 900px) {
    padding: 0;
  }
`;

const ImageContainer = styled(Box)`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    max-width: 100%;
    height: auto;
    border-radius: 10px;
  }

  @media (max-width: 900px) {
    margin-top: 20px;
  }
`;

const PerformanceManagement= ({
  title,
  description,
  features,
  image,
}: PerformanceManagementProps) => {
  return (
    <ResponsiveBox>
      <TextContainer>
        <Heading typeHeading='h2' label={title} color='#004687' fontSize='2.5rem' fontWeight='bold'/>
        <Text>{description}</Text>
        <FeatureList items={features} />
        <Link label="Learn More" href="#" />
      </TextContainer>

      <ImageContainer>
        <img src={image} alt={title} />
      </ImageContainer>
    </ResponsiveBox>
  );
};

export default PerformanceManagement ;
