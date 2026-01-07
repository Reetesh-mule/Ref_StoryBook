import Heading from "../../Atoms/Heading/Heading";
import styled from "styled-components";

export interface DetailItem {
  label: string;
  value: string;
}

interface DetailCardProps {
  title: string;
  items: DetailItem[];

  labelSx? : object;
  valueSx?: object;
  CardSx? : object;
  headerSx?: object;
}

const Card = styled.div`
  flex: 1 1 260px;
  padding: 20px;
  background-color: #fff;
  border-radius: 12px;
  border: 1px solid #e0e0e0;
  box-shadow: 0 4px 8px rgba(0,0,0,0.05);
`;

const Row = styled.p`
  font-size: 15px;
  margin-bottom: 8px;

  span.label {
    font-weight: 600;
    color: #333;
  }

  span.value {
    margin-left: 6px;
    color: #666;
  }
`;

const DetailCard: React.FC<DetailCardProps> = ({ 
    title, items, CardSx, headerSx, labelSx, valueSx }) => {
  return (
    <Card style={{
        ...CardSx,
    }}>
      <Heading label={title} variant="h3" sx={{...headerSx}}/>
      {items.map((item, idx) => (
        <Row key={idx}>
          <span className="label" style={{...labelSx}}>{item.label}:</span>
          <span className="value" style={{...valueSx}}>{item.value}</span>
        </Row>
      ))}
    </Card>
  );
};

export default DetailCard;
