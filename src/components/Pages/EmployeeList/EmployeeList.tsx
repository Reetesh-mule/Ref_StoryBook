import { useMediaQuery } from "@mui/material";
import styled from "styled-components";
import EmployeeCard from "../../Molecules/Employee/EmployeeCard";
import EmployeeTable from "../../Organisms/EmployeeTable/EmployeeTable";


export const EmployeeTableContainer = styled.div`
  height: auto;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: center;
  margin-left : 2rem;
`;

function EmployeeList() {

    const isSmallScreen = useMediaQuery('640px')
    return (
        <>
        <EmployeeTableContainer>
            {
                isSmallScreen? 
                    <EmployeeCard />
                :
                    <EmployeeTable/>
            }
        </EmployeeTableContainer>
        </>
    )
}
export default EmployeeList;