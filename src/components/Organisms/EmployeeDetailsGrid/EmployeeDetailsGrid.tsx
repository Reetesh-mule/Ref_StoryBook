import styled from "styled-components";
import DetailCard from "../../Molecules/DetailCard/DetailCard";

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const EmployeeDetailsGrid = ({ sections }: any) => {
  return (
    <Grid>
      {sections.map((section: any, index: number) => (
        <DetailCard
          key={index}
          title={section.title}
          items={section.items}
          cardStyle={section.cardStyle}
          headerStyle={section.headerStyle}
        />
      ))}
    </Grid>
  );
};

export default EmployeeDetailsGrid;
