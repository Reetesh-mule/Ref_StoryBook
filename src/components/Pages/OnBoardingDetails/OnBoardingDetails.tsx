import Heading from "../../Atoms/Heading/Heading";
import Link from "../../Atoms/Link/Link";
import ReusableDataGrid from "../../Organisms/Table/Table";


function OnBoardingDetails() {
    
    return(
        <>
        <Heading 
            label="OnBoarding Personal Details"
            variant="h4"
            headingStyle={{
                fontSize: "20px"
            }}
        />

        <ReusableDataGrid 
                tableStyle={{
                    width: "860px"
                }}
                columns={[
                    { field: 'id', headerName: 'ID', width: 100 },
                    { field: 'fullName', headerName: 'Full Name', width: 250 },
                    { field: 'candidateStatus', headerName: 'Candidate Status', width: 250 },
                    
                    { 
                      field: 'action', 
                      headerName: 'Action', 
                      width: 250,
                      renderCell : ()=> (
                        <>
                          <Link 
                            label="View Details"
                            href="ViewDetails.tsx"
                            linkStyle={{
                                border: "1px solid #1976d2",
                                padding:" 5px 15px",
                                borderRadius: "4px",
                                color: "#1976d2",
                                fontWeight: "500",
                                fontSize:" 0.875rem",
                                lineHeight: "1.75",
                                letterSpacing: "0.02857em",
                                textTransform: "uppercase",
                                minWidth: "64px"
                            }}      
                          />
                        </>
                      )
                    },
                ]}
                headerStyle={{
                  backgroundColor : "#50a7ff",
                  width: "500px"
                }}
                rows={[
                    {
                        id : 1,
                        fullName : "John Doe",
                        candidateStatus : "Approved",
                        
                    },
                    {
                        id : 2,
                        fullName : "Jane Fro",
                        candidateStatus : ""
                    },
                    {
                        id : 3,
                        fullName : "Vishal Mane",
                        candidateStatus : "",
                        
                    },
                    {
                        id : 4,
                        fullName : "Harshal Khairnar",
                        candidateStatus : ""
                    },
                ]}
              />
        </>
    )
}
export default OnBoardingDetails;