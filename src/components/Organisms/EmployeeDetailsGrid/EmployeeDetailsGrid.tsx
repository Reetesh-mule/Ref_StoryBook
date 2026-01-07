import styled from "styled-components";
import DetailCard from "../../Molecules/DetailCard/DetailCard";

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
`;

const EmployeeDetailsGrid = ({ sections }: any) => {
  return (
    <Grid>
      {sections.map((section: any, index: number) => (
        <DetailCard
          key={index}
          title={section.title}
          items={section.items}
        />
      ))}
    </Grid>
  );
};

export default EmployeeDetailsGrid;
