import { WidthFull } from "@mui/icons-material";
import Form from "../../Organisms/Form/Form";
import styled from "styled-components";

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f7f8fa;
`;

const CreateTask = () => {
  return (
    <PageWrapper>
      <Form
        title="Create Task"
        titleStyle = {{
          color:"#333",
          fontSize:"1.75rem",
          margin:"0 0 1.5rem 0",
        }}
        width={600}
        fields={[
          {
            name: "taskDetails",
            type : "text",
            textInputlabel : "Task Details",
            grid: { xs: 6 },
            inputStyle: {
                width: "300px"
            },
          },
          {
            name: "employeeName",
            type : "text",
            textInputlabel : "Resource Name",
            grid: { xs: 6 },
            inputStyle: {
                width: "300px"
            },
          },

          {
            name: "startDate",
            type : "date",
            textInputlabel : "Start Date",
            grid: { xs: 6 },
            inputStyle: {
                width : "300px"
            },
          },

          {
            name: "endDate",
            type : "date",
            textInputlabel : "End Date",
            grid : {xs : 6},
            inputStyle: {
                width : "300px"
            },
          },

          {
            name: "todaysStatus",
            type : "text",
            textInputlabel : "Today's Status",
            grid: { xs: 6 },
            inputStyle: {
                width: "300px"
            },
          },
          {
            name: "employeeName",
            type : "text",
            textInputlabel : "Resource Name",
            grid: { xs: 6 },
            inputStyle: {
                width: "300px"
            },
          },

          {
            name: "completionTask",
            type : "select",
            noValue : "CompletionTask",
            textInputlabel : "Completion Task ",
            options : [
                {label :"Done", value: "done"},
                {label :"Not Done", value: "not done"}],
            grid: { xs: 6 },
            inputStyle: {
                width: "300px"
            },
          },
          {
            name: "ticketNumber",
            type : "text",
            textInputlabel : "Ticket Number",
            grid: { xs: 6 },
            inputStyle: {
                width: "300px"
            },
          },
          {
            name: "expectedCompletionDate",
            type : "date",
            textInputlabel : "Expected Completion Date",
            grid: { xs: 6 },
            inputStyle: {
                width: "300px"
            },
          },
          {
            name: "hoursSpent",
            type : "number",
            textInputlabel : "Hour's Spent",
            grid: { xs: 6 },
            inputStyle: {
                width: "300px"
            },
          },
        ]}
        checkbox={{
            label : "Reviewed",
            name : "reviewed"
        }}
        fieldStyle={{}}
        primaryButton={{
          label: "Create",
          buttonStyle : {
            width : "100px",
            height: "40px"
          }
        }}
        buttonContainerStyle={{
            width: "100%",
            textAlign : "center",
        }}
      />
    </PageWrapper>
  );
};

export default CreateTask;
