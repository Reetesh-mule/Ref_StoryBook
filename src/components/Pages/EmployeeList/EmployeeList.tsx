import { useMediaQuery } from "@mui/material";
import styled from "styled-components";
import EmployeeCard from "../../Molecules/EmployeeCard/EmployeeCard";
import Button from "../../Atoms/Button/Button";
import ReusableDataGrid from "../../Organisms/Table/Table";
import { Delete, Edit, Visibility } from "@mui/icons-material";

export const EmployeeTableContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 1rem 2rem;
`;

interface EmployeeListProps {
  rows: {
    id? : number;
    employeeId : string;
    employeeName : string;
    designation : string;
    isActive : boolean;
    action? : string; 
  }[];
}

const EmployeeList: React.FC<EmployeeListProps> = ({ rows }) => {
  const isSmallScreen = useMediaQuery("(max-width:640px)");

  return (
    <EmployeeTableContainer>
      <Button
        label="Create Employee"
        buttonStyle={{
          backgroundColor : "#007bff",
          color: "white",
          fontSize :"14px",
          textTransform : "none",
          width: "auto",
        }} 
      />
      {isSmallScreen ? (
        <>
          {rows.map((emp) => (
            <EmployeeCard
              key={emp.id}
              id={emp.employeeId}
              name={emp.employeeName}
              role={emp.designation || ""} 
              isActive={emp.isActive}
            />
          ))}
        </>
      ) : (
        <ReusableDataGrid
          columns={[
            { field: 'id', headerName: 'Employee Id', width: 250 },
            { field: 'employeeName', headerName: 'Employee Name', width: 250 },
            { field: 'designation', headerName: 'Designation', width: 250 },
            { 
              field: 'action',
              headerName: 'Action',
              width: 250,
              renderCell : ()=> (
                <>
                  <Edit sx={{color: "#007bff", margin: "0px 10px"}}/>
                  <Delete sx={{color: "red", margin: "0px 10px"}}/>
                  <Visibility sx={{color: "#007bff", margin: "0px 10px"}}/>
                </>
              ) },
          ]}
          headerStyle={{
            textAlign : "center"
          }}

          rows={rows ||
          [
            {
              id : 1,
              employeeId : 755,
              employeeName : "Chandrashekhar Patle",
              designation : "Full stack developer intern",
              action : "Edit-View-Delete"
            },
            {
              id : 2,
              employeeId : 454,
              employeeName : "Vishal Mane",
              designation : "Senior Full stack developer ",
              action : "Edit-View-Delete"
            }
          ]}
        />
      )}
    </EmployeeTableContainer>
  );
};

export default EmployeeList;
