import { Box, Grid, useMediaQuery } from "@mui/material";
import Button from "../../Atoms/Button/Button";
import InputField from "../../Molecules/InputField/InputField";
import SelectOption from "../../Molecules/SelectOption/SelectOption";
import styled from "styled-components";

export const ButtonStyle = styled.div`
  margin: 2rem;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export interface EditEmployeeFormProps {
  isEdit?: boolean;
  onSubmit?: () => void;

  inputButtonSx? : object;
  selectOptionSx? : object;
  ButtonSx? : object;
}

const EditEmployeeForm: React.FC<EditEmployeeFormProps> = ({
  isEdit = false,
  onSubmit,
}) => {
  const isSmallScreen = useMediaQuery("(max-width:800px)");

  return (
    <Box component="form" onSubmit={onSubmit}>
      <Grid container spacing={8}>
        <InputField label="Employee ID :" type="text" name="employeeId" />
        <InputField label="Contact Number :" type="number" name="contactNumber" />
        <InputField label="First Name :" type="text" name="firstName" />
        <InputField label="Last Name :" type="text" name="lastName" />

        <SelectOption
          label="Department :"
          noValue="Department"
          selectItem={["HR", "Engineering", "Marketing"]}
        />

        <SelectOption
          label="Role :"
          selectItem={["Admin", "Employee", "Super Admin"]}
        />

        <InputField label="Email :" type="email" name="email" />

        <ButtonStyle>
          <Button
          label={isEdit ? "Update Employee" : "Create Employee"}
            sx={{
              width: isSmallScreen ? "100%" : "60%",
              height: "4rem",
              textAlign: "center",
              marginLeft: "10px",
              padding:"0px 10px",
              backgroundColor:"#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
              boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.1)",
              transition: "background-color 0.3s ease, transform 0.2s ease",

             " &:hover": {
                backgroundColor: "#005bb5",
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.15)"
              }
            }}
          />
            
        </ButtonStyle>
      </Grid>
    </Box>
  );
};

export default EditEmployeeForm;
