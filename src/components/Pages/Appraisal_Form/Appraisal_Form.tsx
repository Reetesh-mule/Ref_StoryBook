import Form from "../../Organisms/Form/Form";
import styled from "styled-components";
import ReusableDataGrid from "../../Organisms/Table/Table";
import { Delete, Edit } from "@mui/icons-material";

const PageWrapper = styled.div`
  min-height: auto;
  display: flex;
  flex-direction: column;
  align-items: space-between;
  justify-content: center;
  background-color: #f7f8fa;
`;

const AppraisalFormPage = () => {
  return (
    <PageWrapper>
      <Form
        title="Appraisal Form"
        titleStyle = {{
          color:"#333",
          fontSize:"2.3rem",
          margin:"0 0 1.5rem 0",
        }}
        width={1000}
        fields={[
          {
            name: "supervisor_id",
            type : "select",
            textInputlabel : "Supervisor Id",
            options : [
                {label : "Harshal Khairnar" , value : "Harshal Khairnar"},
                {label : "Chandrashekhar Patle" , value : "Chandrashekhar"},
                {label : "Vishal Mane" , value : "Vishal"},
            ],
            
            inputStyle: {
                width : "300px",
                marginRight : "400px"
            },
          },

          {
            name: "Goals",
            type : "text",
            textInputlabel : "Goals", 
            grid: { xs: 12, sm: 4 },
            inputStyle: {
                width: "300px",
                
            },
          },

          {
            name: "candidateComment",
            type : "text",
            textInputlabel : "Candidate Comment", 
            grid: { xs: 12, sm: 4 },
            inputStyle: {
                 width: "300px",
                display : "block",
            },
          },

          {
            name: "supervisorComment",
            type : "text",
            textInputlabel : "Supervisor Comment", 
            grid: { xs: 12, sm: 4 },
            inputStyle: {
                 width: "300px",
                display : "block",
            },
          },

          {
            name: "hrComment",
            type : "text",
            textInputlabel : "HR Comment", 
            grid: { xs: 12, sm: 4 },
            inputStyle: {
                width: "300px",
                display : "block",
            },
          },

          {
            name: "ratings",
            type : "number",
            textInputlabel : "Ratings", 
            grid: { xs: 12, sm: 4 },
            inputStyle: {
                 width: "300px",
                display : "block",
            },
          },

          {
            name: "supervisor_id",
            type : "select",
            textInputlabel : "Supervisor Id",
            options : [
                {label : "Harshal Khairnar" , value : "Harshal Khairnar"},
                {label : "Chandrashekhar Patle" , value : "Chandrashekhar"},
                {label : "Vishal Mane" , value : "Vishal"},
            ],
            grid: { xs: 12, sm: 4 },
            inputStyle: {
               width : "300px"
            },
          },

          
        ]}
        fieldStyle={{}}
        primaryButton={{
          label: "+ Add Form",
          buttonStyle : {
            width : "auto",
            height: "auto",
            padding : "6px 10px"
          }
        }}

        buttonContainerStyle={{
            width : "100%",
            display : "flex",
            justifyContent : "center",
            alignItems : "center",
        }}  
      />

      <ReusableDataGrid 
        columns={[
            { field: 'id', headerName: 'Sr. No.', width: 100 },
            { field: 'employeeId', headerName: 'Employee Id', width: 250 },
            { field: 'goals', headerName: 'Goals', width: 250 },
            { field: 'candidateComment', headerName: 'Candidate Comment', width: 250 },
            { field: 'supervisorComment', headerName: 'Supervisor Comment', width: 250 },
            { field: 'hrComment', headerName: 'HR Comment', width: 250 },
            { field: 'ratings', headerName: 'Ratings', width: 250 },
            { 
              field: 'action', 
              headerName: 'Action', 
              width: 250,
              renderCell : ()=> (
                <>
                  <Edit sx={{margin : "0px 10px", color: "#007bff"}}/>
                  <Delete sx={{margin : "0px 10px", color: "#007bff"}}/>
                </>
              )
            },
        ]}
        headerStyle={{
          backgroundColor : "#cfcfcf",
        }}
        rows={[
            {
                id : 1,
                employeeId : "chandra@1234",
                goals : "Migrate 360 UI into storybook",
                candidateComment : "this is appraisal",
                supervisorComment : "this is appraisal sup",
                hrComment : "appraisal from HR",
                ratings : "5",  
            },
            {
                id : 2,
                employeeId : "test@1234",
                goals : "Migrate 360 Update",
                candidateComment : "this is Update",
                supervisorComment : "this is Update sup",
                hrComment : "Update from HR",
                ratings : "5",
            },
        ]}
      />
    </PageWrapper>
  );
};

export default AppraisalFormPage;
