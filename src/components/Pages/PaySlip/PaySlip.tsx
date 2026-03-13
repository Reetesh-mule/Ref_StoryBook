
import ReusableDataGrid from "../../Organisms/Table/Table";
import { Button, Stack } from "@mui/material";

const PaySlip = () => {
  const rows = [
    {
      Employee_Id: 121,
      Employee_Name: "Sumit kalokhe",
      Designation: "Frontend Developer",
    },
    {
      Employee_Id: 270,
      Employee_Name: "Rushekesh Vasande",
      Designation: "",
    },
    {
      Employee_Id: 358,
      Employee_Name: "Omkar Gavali",
      Designation: "",
    },
    {
      Employee_Id: 413,
      Employee_Name: "Mohd Arif",
      Designation: "",
    },
    {
      Employee_Id: 543,
      Employee_Name: "Durgesh Suryawa",
      Designation: "",
    },
    {
      Employee_Id: 676,
      Employee_Name: "Priyanka Gore",
      Designation: "",
    },
    {
      Employee_Id: 755,
      Employee_Name: "",
      Designation: "chandrashekhar",
    },
    {
      Employee_Id: 759,
      Employee_Name: "Imaran Suryawanshi",
      Designation: "",
    },
  ];

  const formattedRows = rows.map((row) => ({
    id: row.Employee_Id,
    ...row,
  }));

  const columns = [
    { field: "Employee_Id", headerName: "Employee ID", width: 150 },
    { field: "Employee_Name", headerName: "Employee Name", width: 200 },
    { field: "Designation", headerName: "Designation", width: 200 },
    {
      field: "Actions",
      headerName: "Actions",
      width: 200,
      renderCell: () => (
        <Stack direction="row" spacing={1}>
          <Button variant="contained" size="small">
            Create
          </Button>
          <Button variant="outlined" size="small">
            View
          </Button>
        </Stack>
      ),
    },
  ];

  return <ReusableDataGrid rows={formattedRows} columns={columns} />;
};

export default PaySlip;
