import { Box } from "@mui/material";
import Button from "../../Atoms/Button/Button";
import TextInput from "../../Atoms/TextInput/TextInput";
import SelectOption from "../../Molecules/SelectOption/SelectOption";
import ReusableDataGrid from "../../Organisms/Table/Table";

export interface TasksProps {
  text?: string[];
}

const Tasks: React.FC<TasksProps> = () => {
  return (
    <>
    <Box sx={{ width: "100vw", display: "flex", justifyContent : "center"}}>

        {["Create", "Progress", "Reset"].map((item)=> (
            <Button
                key={item}
                label={item}
                buttonStyle={{
                    backgroundColor : "#007bff",
                    color: "white",
                    margin: "0px 6px",
                    height : '34px',
                    padding: "0px 10px",
                    textTransform : "none"
                }}
        />
        ))}
       
    </Box>

    <Box sx={{ width: "100vw", display: "flex", justifyContent : "center", marginTop: "20px"}}>
       
       {["from", "to"].map((item)=> (
            <TextInput 
                label={item} 
                type="date" 
                name={item}
                style={{
                    width: "180px",
                    margin: "0px 8px",
                    height: "34px"
                }} 
        />
       ))}

        <SelectOption 
            noValue="employees" 
            selectItem={[
                {label : "Vishal Mane", value: "Vishal Mane"},
                {label : "Chandra Patle", value: "Chandra Patle"},
                {label : "Harshal Khainar", value: "Harshal Khainar"},
            ]}
            selectContainerStyle={{
                width : "170px",
                marginTop : "-10px"
            }}
            selectStyle={{
            height: "45px"
            }}
         />
    </Box>

    <ReusableDataGrid 
        columns= {[
          { field: 'taskID', headerName: 'Task ID', width: 250 },
          { field: 'taskDetails', headerName: 'Task Details', width: 250 },
          { field: 'resourceName', headerName: 'Resource Name', width: 250 },
          { field: 'start_date', headerName: 'Start Date', width: 250 },
          { field: 'end_date', headerName: 'End Date', width: 250 },
          { field: "todays_Status", headerName: "Today's Status", width: 250 },
          { field: 'comment', headerName: 'Comment', width: 250 },
          { field: "completion_Status", headerName: "Completion Status", width: 250 },
          { field: "expectedCompletionStatus", headerName: "Expected Completion Date", width: 250 },
          { field: 'ticketNumber', headerName: 'Ticket Number', width: 250 },
          { field: 'hoursSpent', headerName: 'Hours Spent', width: 250 },
          { field: 'reviewed', headerName: 'Reviewed', width: 250 },
          {
            field: 'action', 
            headerName: 'Actions',
            width: 250, renderCell: () => <Button  
                label="Edit" 
                buttonStyle={{
                    backgroundColor : "#007bff",
                    color : "white"
                 }}
            />,},
        ]}

        headerStyle={{
            backgroundColor : "#dddddd"
        }}

        rows={[
            {
                id :1,
               taskID: 1,
               taskDetails : "this is storybook migration",
               resourceName : "resource34",
               start_date : "22/01/2026",
               end_date : "23/01/2026",
               todays_Status : "migration start",
               comment : "all are working",
               completion_Status : "by friday it complete",
               expectedCompletionStatus : "by saturday",
               ticketNumber : 4343,
               hoursSpent : 8,
               reviewed : "Yes", 
            },
            {
                id :1,
               taskID: 1,
               taskDetails : "this is storybook migration",
               resourceName : "resource34",
               start_date : "22/01/2026",
               end_date : "23/01/2026",
               todays_Status : "migration start",
               comment : "all are working",
               completion_Status : "by friday it complete",
               expectedCompletionStatus : "by saturday",
               ticketNumber : 4343,
               hoursSpent : 8,
               reviewed : "Yes", 
            },
            {
                id :1,
               taskID: 1,
               taskDetails : "this is storybook migration",
               resourceName : "resource34",
               start_date : "22/01/2026",
               end_date : "23/01/2026",
               todays_Status : "migration start",
               comment : "all are working",
               completion_Status : "by friday it complete",
               expectedCompletionStatus : "by saturday",
               ticketNumber : 4343,
               hoursSpent : 8,
               reviewed : "Yes", 
            },
            {
                id :1,
               taskID: 1,
               taskDetails : "this is storybook migration",
               resourceName : "resource34",
               start_date : "22/01/2026",
               end_date : "23/01/2026",
               todays_Status : "migration start",
               comment : "all are working",
               completion_Status : "by friday it complete",
               expectedCompletionStatus : "by saturday",
               ticketNumber : 4343,
               hoursSpent : 8,
               reviewed : "Yes", 
            },
            {
                id :1,
               taskID: 1,
               taskDetails : "this is storybook migration",
               resourceName : "resource34",
               start_date : "22/01/2026",
               end_date : "23/01/2026",
               todays_Status : "migration start",
               comment : "all are working",
               completion_Status : "by friday it complete",
               expectedCompletionStatus : "by saturday",
               ticketNumber : 4343,
               hoursSpent : 8,
               reviewed : "Yes", 
            },
        ]}
    />
    </>
  );
};

export default Tasks;
