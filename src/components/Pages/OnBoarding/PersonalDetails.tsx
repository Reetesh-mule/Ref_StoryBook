import Form from "../../Organisms/Form/Form";

interface PersonalDetailsFormProps {
    onSuccess: () => void;
}

function PersonalDetails({onSuccess} : PersonalDetailsFormProps) {
  return (
    <>
      <Form
        containerStyle={{
          boxShadow: "none",
          borderRadius: "none",
        }}
        width={"95%"}
        fields={[
          {
            name: "fullName",
            type: "text",
            textInputlabel: "Full Name",
            inputStyle: {
              width: "1000px",
              height: "57px",
            },
          },
          {
            name: "dateOfBirth",
            type: "date",
            textInputlabel: "Date Of Birth",
            inputStyle: {
              width: "490px",
              height: "57px",
              marginRight: "10px",
            },
          },
          {
            name: "maritalStatus",
            type: "select",
            textInputlabel: "Marital Status",
            options: [
              { label: "Single", value: "single" },
              { label: "Married", value: "married" },
            ],
            inputStyle: {
              width: "480px",
            },
          },
          {
            name: "personalEmail",
            type: "email",
            textInputlabel: "Personal Email",

            inputStyle: {
              width: "1000px",
              height: "57px",
            },
          },
          {
            name: "idType",
            type: "select",
            noValue: "ID Type",
            options: [
              { label: "Aadhar Card", value: "aadharCard" },
              { label: "Pan Card", value: "panCard" },
            ],

            inputStyle: {
              width: "480px",
              height: "57px",
              marginRight: "10px",
            },
          },
          {
            name: "idNumber",
            type: "number",
            textInputlabel: "ID Number",

            inputStyle: {
              width: "490px",
              height: "57px",
            },
          },
          {
            fieldStyle: {
              margin: "20px 0px",
              display: "flex",
              flexDirection: "column",
              alignItems: "normal",
              gap: "0px",
            },
            name: "linkedIn",
            type: "text",
            label: "LinkedIn URL",
            labelStyle: {
              width: "100%",
              display: "block",
              fontWeight: "none",
              margin: "0px",
            },
            textInputlabel: "LinkedIn URL",
            inputStyle: {
              width: "1000px",
              height: "57px",
              margin: "0px",
            },
          },
          {
            name: "currentAddress",
            type: "text",
            textInputlabel: "Current Address",
            inputStyle: {
              width: "1000px",
              height: "100px",
            },
          },
          {
            name: "permanentAddress",
            type: "text",
            textInputlabel: "Permanent Address",
            inputStyle: {
              width: "1000px",
              height: "100px",
            },
          },

          {
            fieldStyle: {
              marginTop: "20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "normal",
            },

            label:
              "(Only PNG/JPEG/JPG/PDF format supported and file must be less than 1MB)",
            labelStyle: {
              width: "100%",
              fontWeight: "none",
              display: "block",
            },
            textInputlabel: "ID Number",
            inputStyle: {
              width: "0",
              height: "0",
              display: "none",
            },
          },

          {
            name: "aadharCard",
            type: "file",
            textInputlabel: "Aadhar Card",
            inputStyle: {
              width: "490px",
              height: "57px",
            },
          },

          {
            name: "panCard",
            type: "file",
            textInputlabel: "Pan Card",
            inputStyle: {
              width: "490px",
              height: "57px",
            },
          },

          {
            name: "passport",
            type: "file",
            textInputlabel: "Passport",
            inputStyle: {
              width: "490px",
              height: "57px",
            },
          },

          {
            name: "photo",
            type: "file",
            textInputlabel: "Photo",
            inputStyle: {
              width: "490px",
              height: "57px",
            },
          },
        ]}
        primaryButton={{
          label: "Submit",
          buttonStyle: {
            width: "120px",
            height: "30px",
            textTransform: "none",
          },
          onClick : onSuccess
        }}
        buttonContainerStyle={{
          width: "100%",
          textAlign: "center",
        }}
      />
    </>
  );
}
export default PersonalDetails;
