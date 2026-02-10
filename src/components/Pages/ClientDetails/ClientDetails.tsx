import { Box } from "@mui/material";
import Button from "../../Atoms/Button/Button";
import InputForm from "../../Molecules/InputField/InputField";
import SelectOption from "../../Molecules/SelectOption/SelectOption";
import ReusableDataGrid from "../../Organisms/Table/Table";


function ClientDetails() {
    
    return(
        <>
        <Box sx={{ 
            width: "90vw", 
            display: "flex", 
            alignItems : "center", 
            padding : "6px 30px",
            borderRadius : "4px",
            boxShadow : "1px 1px 4px #dbdbdb, -1px -1px 4px #dbdbdb"}}>

        <Button
            label="Download"
            buttonStyle={{
                backgroundColor : "#007bff",
                color: "white",
                margin: "0px 6px",
                width: "170px",
                fontSize : "18px",
                height : '40px',
                padding: "10px 20px",
                textTransform : "none"
            }}
        />

        <SelectOption 
            noValue="Select type form" 
            selectItem={[
                {label : "Enquiry", value: "enquiry"},
                {label : "Contact", value: "contact"},
            ]}
            selectContainerStyle={{
                width : "170px",
            }}
            selectStyle={{
            height: "35px"
            }}
         />
       
       {["Start Date:", "End Date:"].map((item)=> (
            <InputForm 
                label={item} 
                type="date" 
                name={item}
                inputContainerStyle={{
                    width: "auto",
                    margin: "0px 4px",
                    display: "flex",
                    gap: "0px",
                }}
                labelStyleSx= {{
                  width: "auto",
                  fontWeight: "none",
                }}
                inputFieldStyle={ {
                  width: "100%",
                  height: "40px",
                  margin: "0px",
                  padding : "0px"
                }}
        
        />
       ))}

       <Button
            label="Reset"
            buttonStyle={{
                backgroundColor : "#007bff",
                color: "white",
                margin: "0px 6px",
                width: "170px",
                fontSize : "18px",
                height : '40px',
                padding: "10px 20px",
                textTransform : "none"
            }}
        />

        
    </Box>

    <ReusableDataGrid 
        columns= {[
          { field: 'clientName', headerName: 'Client Name', width: 250 },
          {
            field: 'companyName', 
            headerName: 'Company Name',
            width: 250, renderCell: () => "TechNeutron Inc."
           },
          { field: 'website', headerName: 'Website', width: 250 },
          { field: 'role', headerName: 'Role', width: 250 },
          { field: 'email', headerName: 'Email', width: 250 },
          { field: 'submissionDate', headerName: 'Submission Date', width: 250 },
        ]}

        rows={[
            {
               id : 1,
               clientName : "Vaibhav shinde",
               role : "Product Manager",
               email : "vaibhav.shinde@techneutron.in",
               submissionDate : "23/01/2026",
            },
            {
               id : 2,
               clientName : "John Doe",
               role : "Product Manager",
               email : "vaibhav.shinde@techneutron.in",
               submissionDate : "23/01/2026",
            },

            {
               id : 3,
               clientName : "John 2",
               role : "Product Manager",
               email : "vaibhav.shinde@techneutron.in",
               submissionDate : "23/01/2026",
            },

            {
               id : 4,
               clientName : "John 3",
               role : "Product Manager",
               email : "vaibhav.shinde@techneutron.in",
               submissionDate : "23/01/2026",
            },

            {
               id : 5,
               clientName : "Vaibhavi",
               role : "Product Manager",
               email : "vaibhav.shinde@techneutron.in",
               submissionDate : "23/01/2026",
            },
            
        ]}
    />
        </>
    )
}
export default ClientDetails;