import "./Recruitment.css";
import ReusableDataGrid from "../../Organisms/Table/Table";
import { Button, Stack } from "@mui/material";

export interface RecruitmentData {
  Recruitment_ID: number;
  Name_of_Position: string;
  Skills: string;
  No_of_Position: number;
  No_of_Application: number;
  Status: string;
}

interface RecruitmentProps {
  rows?: RecruitmentData[];
}

const Recruitment = ({ rows = [] }: RecruitmentProps) => {
  const formattedRows = rows.map((row) => ({
    id: row.Recruitment_ID,
    ...row,
  }));

  const columns = [
    { field: "Recruitment_ID", headerName: "Recruitment ID", width: 150 },
    { field: "Name_of_Position", headerName: "Name of Position", width: 200 },
    { field: "Skills", headerName: "Skills", width: 250 },
    { field: "No_of_Position", headerName: "No of Position", width: 150 },
    { field: "No_of_Application", headerName: "No of Application", width: 180 },
    { field: "Status", headerName: "Status", width: 120 },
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
            DELETE
          </Button>
        </Stack>
      ),
    },
  ];

  return (
    <div className="recruitment-page">
      {/* Button */}
      <Stack direction="row" justifyContent="center" sx={{ mb: 3 }}>
        <Button variant="contained">CREATE NEW RECRUITMENT</Button>
      </Stack>

      {/* Table */}
      <div className="recruitment-table-wrapper">
        <ReusableDataGrid rows={formattedRows} columns={columns} />
      </div>
    </div>
  );
};

export default Recruitment;
