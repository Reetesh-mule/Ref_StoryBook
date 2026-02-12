import ReusableDataGrid from "../../Organisms/Table/Table";

function ViewPost() {
  return (
    <>
      <ReusableDataGrid
        headerStyle={{
          backgroundColor: "#e4e4e4",
          color: "black",
          fontWeight : "550"
        }}
        columns={[
          { field: "id", headerName: "ID", width: 150 },
          { field: "client", headerName: "Client Name", width: 250 },
          { field: "post", headerName: "Post", width: 250 },
          { field: "postDate", headerName: "Post Date", width: 250 },
          { field: "postTime", headerName: "Post Time", width: 250 },
          { field: "status", headerName: "Status", width: 250 },
        ]}
        rows={[
          {
            id: 1,
            client: "",
            post: "",
            postDate: "",
            postTime: "",
            status: "",
          },
        ]}
        bodyStyle={{
          display: "flex",
          alignItems: "center",
        }}
        tableStyle={{
          border: "1px solid #dcdcdc",
        }}
      />
    </>
  );
}
export default ViewPost;
