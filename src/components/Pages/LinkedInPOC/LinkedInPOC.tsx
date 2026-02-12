import { Box } from "@mui/material";
import Heading from "../../Atoms/Heading/Heading";
import SelectOption from "../../Molecules/SelectOption/SelectOption";
import Button from "../../Atoms/Button/Button";
import ReusableDataGrid from "../../Organisms/Table/Table";
import TextInput from "../../Atoms/TextInput/TextInput";
import { useState } from "react";

function LinkedInPOC() {
    let [row, setRow] = useState< object[]>([
         {
           id : 1,
           client : "",
           post : "",
           image : "",
           video : "",
           postDate : "",
           postTime: "",
           action : ""
        },
    ]
    )
    const addRow = ()=>{
        setRow((prev)=> [...prev, 
            {
           id : 1,
           client : "",
           post : "",
           image : "",
           video : "",
           postDate : "",
           postTime: "",
           action : ""
        },
        ])

    }
  return (
    <>
      <Heading
        label="LinkedIn POC!"
        variant="h1"
        headingStyle={{
          fontSize: "30px",
        }}
      />
      <Box sx={{display:"flex", alignItems : "center"}}>
        <SelectOption 
            noValue="" 
            selectItem={[
                {label : "Enquiry", value: "enquiry"},
                {label : "Contact", value: "contact"},
            ]}
            selectContainerStyle={{
                width : "170px",
            }}
            selectStyle={{
            height: "40px",
            borderColor : "none"
            }}
         />

         {["Authorize", "View Posts"].map((item)=> (
            <Button
                key={item}
                label={item}
                buttonStyle={{
                    backgroundColor : "#007bff",
                    color: "white",
                    margin: "0px 6px",
                    height : '40px',
                    padding: "0px 10px",
                    textTransform : "none"
                }}
             />
        ))}
      </Box>

      <ReusableDataGrid
        headerStyle={{
            backgroundColor : "transparent",
            border : '1px solid #dcdcdc',
            borderRight : "none",
            fontWeight : "900",
        }}
        columns= {[
            {
            field: 'client', 
            headerName: 'Client',
            width: 250, 
            renderCell: () => (
                <SelectOption 
                    noValue="" 
                    selectItem={[

                    ]}
                    selectContainerStyle={{
                        width : "180px",
                    }}
                    selectStyle={{
                        padding: "none",
                        borderColor : "none"
                    }}
                />
            )
           },
          {
            field: 'post', 
            headerName: 'Post',
            width: 250, renderCell: () => (
                <TextInput
                    name= "post"
                    type="text"
                    placeholder="Enter post text.."
                    style={{
                        width: "200px",
                        padding: "none"
                    }}
                />
            )
          },
          {
            field: 'image', 
            headerName: 'Image',
            width: 250, renderCell: () => (
                <TextInput
                    name= "image"
                    type="file"
                    style={{
                        width: "180px",
                        
                    }}
                />
            )
          },
          {
            field: 'video', 
            headerName: 'Video',
            width: 250, renderCell: () => (
                <TextInput
                    name= "video"
                    type="file"
                    style={{
                        width: "180px",
                        
                    }}
                />
            )
          },
          {
            field: 'postDate', 
            headerName: 'Post Date',
            width: 250, renderCell: () => (
                <TextInput
                    name= "postDate"
                    type="date"
                    style={{
                        width: "160px",
                       
                    }}
                />
            )
          },
          {
            field: 'postTime', 
            headerName: 'Post Time',
            width: 150, renderCell: () => (
                <TextInput
                    name= "postTime"
                    type="time"
                    style={{
                        width: "100px",
                        
                    }}
                />
            )
          },
          {
            field: 'action', 
            headerName: 'Action',
            width: 100, renderCell: () => (
                <Button
                    label="Save"
                    buttonStyle={{
                        backgroundColor : "#019020",
                        color: "white",
                        margin: "0px 6px",
                        height : '40px',
                        padding: "0px 10px",
                        textTransform : "none",
                        
                    }}
                />
            )
          },
        ]}

        rows={[
            {
               id : 1,
               client : "",
               post : "",
               image : "",
               video : "",
               postDate : "",
               postTime: "",
               action : ""
            },
            ...row
            
        ]}
        bodyStyle={{
            display : "flex",
            alignItems : "center",
            
        }}
        tableStyle={{
            border : '1px solid #dcdcdc',
        }}
    />

        <Button
            label="Add Row"
            onClick={addRow}
            buttonStyle={{
                textTransform : "none",
                color: "black",
                border: "1px solid black",
                padding: "none",
                height: "30px"
            }}
        />
    

    <Box sx={{display : "flex", justifyContent: "center"}}>
        
        <Button
            label="Post to Linkedin"
            buttonStyle={{
                textTransform : "none",
                color: "white",
                backgroundColor : "#b750b9",
                padding : "10px 25px"
            }}
        />
    </Box>
    </>
  );
}
export default LinkedInPOC;
