import { Box } from "@mui/material";
import Button from "../../Atoms/Button/Button";
import ReusableDataGrid from "../../Organisms/Table/Table";
import Heading from "../../Atoms/Heading/Heading";

export interface ProgressTableProps {
  text?: string[];
}

const ProgressTable: React.FC<ProgressTableProps> = () => {
  return (
    <>
    <Box sx={{ width: "100vw", display: "flex", justifyContent : "center"}}>
      <Heading 
        label="Task Progress" 
        variant="h1"
        headingStyle={{
            color : "rgb(25, 118, 210)",
            fontSize : "calc(1.375rem + 1.5vw)",
            marginBottom: "20px",
            fontFamily: "Roboto, sans-serif",
            marginTop: "20px"
        }}
       />
    </Box>
    <Button
        label="Go to Task List"
        buttonStyle={{
            backgroundColor : "#007bff",
            color: "white",
            margin: "0px 6px",
            height : '40px',
            padding: "0px 10px"
        }}
    />  

    <ReusableDataGrid 
        columns= {[
          { field: 'employeeName', headerName: 'Employee Name', width: 250 },
          { field: 'assignedTask', headerName: 'Assigned Task ', width: 250 },
          { field: 'completedTask', headerName: 'Completed Task', width: 250 },
          { field: "nonCompletedTask", headerName: "Non-Completed Task", width: 250 },
          { field: 'progress', headerName: 'Progress', width: 250 },
        ]}

        rows={[
            {
               id :1,
               employeeName : "Sumit Kalokhe",
               assignedTask : "0",
               completedTask : "0",
               nonCompletedTask : "0",
               progress : "0", 
            },
             {
               id :2,
               employeeName : "Rushekesh Vasande",
               assignedTask : "0",
               completedTask : "0",
               nonCompletedTask : "0",
               progress : "0", 
            },
             {
               id :3,
               employeeName : "omkar Gavali",
               assignedTask : "0",
               completedTask : "0",
               nonCompletedTask : "0",
               progress : "0", 
            },
             {
               id :4,
               employeeName : "mohd arif",
               assignedTask : "0",
               completedTask : "0",
               nonCompletedTask : "0",
               progress : "0", 
            },
            {
               id :5,
               employeeName : "Durgesh Suryawanshi",
               assignedTask : "0",
               completedTask : "0",
               nonCompletedTask : "0",
               progress : "0", 
            },
        ]}
    />
    </>
  );
};

export default ProgressTable;
