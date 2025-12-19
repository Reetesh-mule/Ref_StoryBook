import { useState } from "react";
import Heading from "../../Atoms/Heading/Heading";
import Paragraph from "../../Atoms/Paragraph/Paragraph";
import { Delete, Add } from "@mui/icons-material";
import { Visibility, Edit } from "@mui/icons-material";
import { styled } from "styled-components";

const CardContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  width: 100%;
  fontfamily: "Sofia-Pro", "Campton", "Helvetica", "Arial", sans-serif;
`;

const Card = styled.div`
  background-color: #fff;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* Same shadow as the table */
  width: 280px;
  padding: 1.5rem;
`;

const ActionButtonContainer = styled.div`
    display: flex;
    justify-content: space-around;
    padding-top: 1rem;
    border-top: 1px solid #888;
`;

function EmployeeCard() {
  const [icon, setIcon] = useState<boolean>(false);

  const handleToggle = () => {
    setIcon((prev) => !prev);
  };
  return (
    <>
      <CardContainer>
        <Card>
          <Heading label="121" typeHeading="h3" color="#333" fontSize="1.2rem" margin="0px 0px 10px 0px"/>
          <Paragraph paragraph="Harshal khairnar" fontSize="20px" color="#4a4a4a" margin="8px 0px" fontWeight="bold" />
          <Paragraph paragraph="Full Stack Developer intern" fontSize="14px" color="#888" margin="0px 0px 14px 0px" />

          <ActionButtonContainer>
            <Edit style={{ fontSize: "24px", color: "#0056b3" }} />
            <span style={{ fontSize: "24px", color: `${icon ? "#0056b3" : "red"}` }} >
              {icon ? (
                <Add onClick={handleToggle} />
              ) : (
                <Delete onClick={handleToggle} />
              )}
            </span>
            <Visibility style={{ fontSize: "24px", color: "#0056b3" }} />
          </ActionButtonContainer>
        </Card>
      </CardContainer>
    </>
  );
}
export default EmployeeCard;
