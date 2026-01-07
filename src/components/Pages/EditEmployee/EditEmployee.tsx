import { Dialog, Container } from "@mui/material";
import { IoArrowBack } from "react-icons/io5";
import EditEmployeeForm from "../../Organisms/EditEmployeeForm/EditEmployeeForm";
import styled from "styled-components";

export const PayslipStyle = styled.div`
  font-family: "Roboto", "Helvetica", "Arial", sans-serif;
`;
export const PayslipTop = styled.div`
  width:100%;
  display:flex;
  flex-direction:row;
  gap:6rem;
  background-color: #EAEAEA;
  padding: 0.5rem 0;
  border-radius: 0.5rem;
  font-size:2rem;
  text-align:center;
  margin-bottom:3rem;
  color: #000000DE;
  
  @media (max-width: 752px){
  font-size:1.5rem;
  width : 70vw;
  gap:0.1rem;
  justify-content:start;
  }
`;

const EditEmployeePage = ({ isEdit = false }: { isEdit?: boolean }) => {
  return (
    <Dialog open scroll="paper">
      <PayslipStyle>
        <Container maxWidth="lg">
          <PayslipTop>
            <span style={{ cursor: "pointer" }}>
              <IoArrowBack />
            </span>

            <span>
              {isEdit ? "Update Employee" : "Create Employee"}
            </span>
          </PayslipTop>

          <EditEmployeeForm isEdit={isEdit} />
        </Container>
      </PayslipStyle>
    </Dialog>
  );
};

export default EditEmployeePage;
