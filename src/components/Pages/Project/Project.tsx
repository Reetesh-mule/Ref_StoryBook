
import ReusableDataGrid from "../../Organisms/Table/Table";
import { Button,Stack,Typography,Select,MenuItem } from "@mui/material";

const Project = () => {
  const rows = [
    {
      Identification: 5,
      Name: "ProjectA",
      Contract: "ContractA",
      Billable_WBS: "WBS1",
      Non_Billable_WBS: "WBS2",
    },
    {
      Identification: 7,
      Name: "ProjectA",
      Contract: "ContractA",
      Billable_WBS: "WBS1",
      Non_Billable_WBS: "WBS2",

    },
  
  ];

  const formattedRows = rows.map((row) => ({
    id: row.Identification,
    ...row,
  }));

  const columns = [
    { field: "Identification", headerName: "Identification", width: 150 },
    { field: "Name", headerName: "Name", width: 200 },
    { field: "Contract", headerName: "Contract", width: 200 },
    { field: "Billable_WBS", headerName: "Billable_WBS", width: 200 },
    { field: "Non_Billable_WBS", headerName: "Non_Billable_WPS" , width: 200 },
    {
      field: "Actions",
      headerName: "Actions",
      width: 200,
      renderCell: () => (
        <Stack direction="row" spacing={1}>
          <Button variant="contained" size="small">
            UPDATE
          </Button>
          <Button variant="outlined" size="small">
            DElETE 
          </Button>
        </Stack>
      ),
    },
  ];

 return (
    <div>

      {/* Top Section */}
      <Stack direction="column" spacing={2} sx={{ mb: 2 }}>

        <Typography variant="h4">Projects</Typography>

        <Stack direction="row" spacing={2} alignItems="center">
          
          <Button variant="contained">
            CREATE PROJECT
          </Button>

          <Typography>Select Project</Typography>

          <Select defaultValue="all" size="small">
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="projectA">Project A</MenuItem>
            <MenuItem value="projectB">Project B</MenuItem>
          </Select>

        </Stack>

      </Stack>

      {/* Table */}
      <ReusableDataGrid rows={formattedRows} columns={columns} />

    </div>
  );
};

export default Project;
