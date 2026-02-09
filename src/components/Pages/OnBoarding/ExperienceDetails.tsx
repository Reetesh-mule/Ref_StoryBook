import ReusableDataGrid from "../../Organisms/Table/Table";


function ExperienceDetails() {
  return (
    <>
      <ReusableDataGrid
        columns={[
          { field: "experienceID", headerName: "Experience ID", width: 250 },
          { field: "employer", headerName: "Employer", width: 250 },
          { field: "designation", headerName: "Designation", width: 250 },
          { field: "start_date", headerName: "Start Date", width: 250 },
          { field: "end_date", headerName: "End Date", width: 250 },
          { field: "modeOfEmployement", headerName: "Mode of Employement", width: 250},
          { field: "action", headerName: "Action", width: 250}
         
        ]}
        headerStyle={{
            backgroundColor : "transparent",
            borderBottom: "3px solid #f0f0f0",
            color : "#535252",
            fontSize : "3.25rem"
        }}
        rows={[]}
      />
    </>
  );
}
export default ExperienceDetails;
