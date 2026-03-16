import ReusableDataGrid from "../../Organisms/Table/Table";
import { Button, Stack, Typography, Select, MenuItem } from "@mui/material";
import "./Project.css"; // Make sure you have the CSS from before

// 1️⃣ Define the row type
export interface ProjectData {
  Identification: number;
  Name: string;
  Contract: string;
  Billable_WBS: string;
  Non_Billable_WBS: string;
}

// 2️⃣ Define props for the component
interface ProjectProps {
  rows?: ProjectData[];
}

const Project = ({ rows = [] }: ProjectProps) => {
  // 3️⃣ Map rows to formatted rows for DataGrid
  const formattedRows = rows.map((row) => ({
    id: row.Identification, // DataGrid needs an 'id' field
    ...row,
  }));

  // 4️⃣ Define table columns
  const columns = [
    { field: "Identification", headerName: "Identification", width: 150 },
    { field: "Name", headerName: "Name", width: 200 },
    { field: "Contract", headerName: "Contract", width: 200 },
    { field: "Billable_WBS", headerName: "Billable WBS", width: 200 },
    { field: "Non_Billable_WBS", headerName: "Non Billable WBS", width: 200 },
    {
      field: "Actions",
      headerName: "Actions",
      width: 200,
      renderCell: () => (
        <Stack direction="row" spacing={1}>
          <Button
            variant="contained"
            size="small"
            className="update-button"
          >
            UPDATE
          </Button>
          <Button
            variant="outlined"
            size="small"
            color="error"
            className="delete-button"
          >
            DELETE
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <div className="project-container">
      {/* Top Section */}
      <Stack direction="column" spacing={2} sx={{ mb: 2 }}>
        <Typography variant="h4" className="project-title">
          Projects
        </Typography>

        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
          className="project-controls"
        >
          <Button
            variant="contained"
            className="create-button"
          >
            CREATE PROJECT
          </Button>

          <Typography>Select Project</Typography>

          <Select
            defaultValue="all"
            size="small"
            className="project-select"
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="projectA">Project A</MenuItem>
            <MenuItem value="projectB">Project B</MenuItem>
          </Select>
        </Stack>
      </Stack>

      {/* Table Section */}
      <div className="project-table">
        <ReusableDataGrid rows={formattedRows} columns={columns} />
      </div>
    </div>
  );
};

export default Project;
