import { FaCheck } from 'react-icons/fa';
import IconText from '../../Atoms/IconText/IconText';

interface FeatureListProps {
  items: string[];
}

const FeatureList = ({ items }: FeatureListProps) => {
  return (
    <>
      {items.map((item, index) => (
        <IconText key={index} icon={<FaCheck />} text={item} />
      ))}
    </>
  );
};

export default FeatureList;
