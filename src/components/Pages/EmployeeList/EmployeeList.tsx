import { useMediaQuery } from "@mui/material";
import styled from "styled-components";
import EmployeeCard from "../../Molecules/EmployeeCard/EmployeeCard";
import EmployeeTable from "../../Organisms/EmployeeTable/EmployeeTable";
import type { Employee } from "../../Organisms/EmployeeTable/EmployeeTable";

export const EmployeeTableContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 2rem;
`;

interface EmployeeListProps {
  employees: Employee[];
}

const EmployeeList: React.FC<EmployeeListProps> = ({ employees }) => {
  const isSmallScreen = useMediaQuery("(max-width:640px)");

  return (
    <EmployeeTableContainer>
      {isSmallScreen ? (
        <>
          {employees.map((emp) => (
            <EmployeeCard
              key={emp.id}
              id={emp.id}
              name={emp.name}
              role={emp.role || ""} 
              isActive={emp.isActive}
            />
          ))}
        </>
      ) : (
        <EmployeeTable rows={employees} />
      )}
    </EmployeeTableContainer>
  );
};

export default EmployeeList;
