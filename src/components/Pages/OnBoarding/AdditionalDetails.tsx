import Form from "../../Organisms/Form/Form";

function AdditionalDetails() {
  return (
    <>
      <Form
        containerStyle={{
          boxShadow: "none",
          borderRadius: "none",
        }}
        width={"100%"}
        fields={[
          {
            fieldStyle: {
              width: "500px",
              margin: "20px 0px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0px",
            },
            name: "board",
            type: "text",
            label: "Your personal strengths",
            labelStyle: {
              width: "100%",
              textAlign: "center",
              fontWeight: "none",
              marginBottom: "10px",
            },
            inputStyle: {
              width: "100%",
              height: "57px",
              margin: "0px",
            },
          },
          {
            fieldStyle: {
              width: "500px",
              margin: "20px 0px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0px",
            },
            name: "board",
            type: "text",
            label: "Your personal areas of improvement",
            labelStyle: {
              width: "100%",
              textAlign: "center",
              fontWeight: "none",
              marginBottom: "10px",
            },
            inputStyle: {
              width: "100%",
              height: "57px",
              margin: "0px",
            },
          },
          {
            fieldStyle: {
              width: "500px",
              margin: "20px 0px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0px",
            },
            name: "marks",
            type: "text",
            label: "Your career objectives",
            labelStyle: {
              width: "100%",
              textAlign: "center",
              fontWeight: "none",
              marginBottom: "10px",
            },
            inputStyle: {
              width: "100%",
              height: "57px",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "500px",
              margin: "20px 0px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0px",
            },
            name: "board",
            type: "text",
            label: "Your expectations from the job/ the Company",
            labelStyle: {
              width: "100%",
              textAlign: "center",
              fontWeight: "none",
              marginBottom: "10px",
            },
            inputStyle: {
              width: "100%",
              height: "57px",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "500px",
              margin: "20px 0px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0px",
            },
            name: "board",
            type: "text",
            label: "Significant Achievements",
            labelStyle: {
              width: "100%",
              textAlign: "center",
              fontWeight: "none",
              marginBottom: "10px",
            },
            inputStyle: {
              width: "100%",
              height: "57px",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "500px",
              margin: "20px 0px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0px",
            },
            name: "board",
            type: "text",
            label: "Other Interests",
            labelStyle: {
              width: "100%",
              textAlign: "center",
              fontWeight: "none",
              marginBottom: "10px",
            },
            inputStyle: {
              width: "100%",
              height: "57px",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "0px 0px",
              gap: "0px",
              display: "flex",
              justifyContent: "flex-start",
            },
            name: "board",
            type: "radio",
            label: "Nationality :",
            labelStyle: {
              textAlign: "center",
              fontWeight: "none",
              marginRight: "10px",
            },
            options: [
              { label: "Indian", value: "indian" },
              { label: "Other", value: "other" },
            ],
            inputStyle: {
              width: "100%",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "0px 0px",
              gap: "0px",
              display: "flex",
              justifyContent: "flex-start",
            },
            name: "board",
            type: "radio",
            label: "Do you hold a valid Passport? (for Indian citizens only) :",
            labelStyle: {
              textAlign: "center",
              fontWeight: "none",
              marginRight: "10px",
            },
            options: [
              { label: "Yes", value: "yes" },
              { label: "No", value: "No" },
            ],
            inputStyle: {
              width: "100%",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "0px 0px",
              gap: "0px",
              display: "flex",
              justifyContent: "flex-start",
            },
            name: "board",
            type: "radio",
            label: "Have you been denied VISA to any country? :",
            labelStyle: {
              textAlign: "center",
              fontWeight: "none",
              marginRight: "10px",
            },
            options: [
              { label: "Yes", value: "yes" },
              { label: "No", value: "No" },
            ],
            inputStyle: {
              width: "100%",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "0px 0px",
              gap: "0px",
              display: "flex",
              justifyContent: "flex-start",
            },
            name: "board",
            type: "radio",
            label:
              "Have you applied for any visa / green card / citizenship that is under process? :",
            labelStyle: {
              textAlign: "center",
              fontWeight: "none",
              marginRight: "10px",
            },
            options: [
              { label: "Yes", value: "yes" },
              { label: "No", value: "No" },
            ],
            inputStyle: {
              width: "100%",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "0px 0px",
              gap: "0px",
              display: "flex",
              justifyContent: "flex-start",
            },
            name: "board",
            type: "radio",
            label: "Have you worked on overseas assignments? :",
            labelStyle: {
              textAlign: "center",
              fontWeight: "none",
              marginRight: "10px",
            },
            options: [
              { label: "Yes", value: "yes" },
              { label: "No", value: "No" },
            ],
            inputStyle: {
              width: "100%",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "0px 0px",
              gap: "0px",
              display: "flex",
              justifyContent: "flex-start",
            },
            name: "board",
            type: "radio",
            label: "Have you applied to this company before? :",
            labelStyle: {
              textAlign: "center",
              fontWeight: "none",
              marginRight: "10px",
            },
            options: [
              { label: "Yes", value: "yes" },
              { label: "No", value: "No" },
            ],
            inputStyle: {
              width: "100%",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "0px 0px",
              gap: "0px",
              display: "flex",
              justifyContent: "flex-start",
            },
            name: "board",
            type: "radio",
            label:
              "Do you have any relative or friend employed with the Company? :",
            labelStyle: {
              textAlign: "center",
              fontWeight: "none",
              marginRight: "10px",
            },
            options: [
              { label: "Yes", value: "yes" },
              { label: "No", value: "No" },
            ],
            inputStyle: {
              width: "100%",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "0px 0px",
              gap: "0px",
              display: "flex",
              justifyContent: "flex-start",
            },
            name: "board",
            type: "radio",
            label:
              "Have you suffered from any major illness, surgery, or accident in the last five years? :",
            labelStyle: {
              textAlign: "center",
              fontWeight: "none",
              marginRight: "10px",
            },
            options: [
              { label: "Yes", value: "yes" },
              { label: "No", value: "No" },
            ],
            inputStyle: {
              width: "100%",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "0px 0px",
              gap: "0px",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            },
            name: "board",
            type: "radio",
            label:
              "Have you ever been arrested, or convicted for any criminal offense, other than minor traffic offenses? In the last ten years, have you been convicted of or pled guilty to any offense? In the last ten years, have you been released from prison on a conviction? :",
            labelStyle: {
              fontWeight: "none",
              marginRight: "10px",
            },
            options: [
              { label: "Yes", value: "yes" },
              { label: "No", value: "No" },
            ],
            inputStyle: {
              width: "auto",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "0px 0px",
              gap: "0px",
              display: "flex",
              justifyContent: "flex-start",
            },
            name: "board",
            type: "radio",
            label:
              "Do you have any commitment to another employer or organization that might affect your employment with us? :",
            labelStyle: {
              fontWeight: "none",
              marginRight: "10px",
            },
            options: [
              { label: "Yes", value: "yes" },
              { label: "No", value: "No" },
            ],
            inputStyle: {
              width: "100%",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "10px 0px",
              gap: "0px",
              display: "flex",
              justifyContent: "flex-start",
              flexDirection: "column",
              alignItems: "flex-start",
            },
            name: "workLocation ",
            type: "text",
            label: "Indicate your preferred work location in India:",
            labelStyle: {
              width: "100%",
              fontWeight: "none",
              marginBottom: "10px",
            },
            inputStyle: {
              width: "500px",
              height: "57px",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "0px 0px",
              gap: "0px",
              display: "flex",
              justifyContent: "flex-start",
            },
            name: "board",
            type: "radio",
            label: "Are you willing to be posted anywhere in India? :",
            labelStyle: {
              fontWeight: "none",
              marginRight: "10px",
            },
            options: [
              { label: "Yes", value: "yes" },
              { label: "No", value: "No" },
            ],
            inputStyle: {
              width: "100%",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "0px 0px",
              gap: "0px",
              display: "flex",
              justifyContent: "flex-start",
            },
            name: "board",
            type: "radio",
            label:
              "Are you willing to be posted anywhere in India for project durations of 1-6 months? :",
            labelStyle: {
              fontWeight: "none",
              marginRight: "10px",
            },
            options: [
              { label: "Yes", value: "yes" },
              { label: "No", value: "No" },
            ],
            inputStyle: {
              width: "100%",
              margin: "0px",
            },
          },

          {
            fieldStyle: {
              width: "1000px",
              margin: "0px 0px",
              gap: "0px",
              display: "flex",
              justifyContent: "flex-start",
            },
            name: "board",
            type: "radio",
            label: "Are you willing to be posted abroad? :",
            labelStyle: {
              fontWeight: "none",
              marginRight: "10px",
            },
            options: [
              { label: "Yes", value: "yes" },
              { label: "No", value: "No" },
            ],
            inputStyle: {
              width: "100%",
              margin: "0px",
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
        }}
        buttonContainerStyle={{
          width: "100%",
          textAlign: "center",
        }}
      />

      <Form
        containerStyle={{
          boxShadow: "none",
          borderRadius: "none",
        }}
        width={"95%"}
        fields={[
          {
            name: "resume",
            type: "file",
            textInputlabel: "Resume",
            inputStyle: {
              width: "490px",
              height: "57px",
            },
          },

          {
            name: "cafForm",
            type: "file",
            textInputlabel: "CAF Form",
            inputStyle: {
              width: "490px",
              height: "57px",
            },
          },

          {
            name: "IRF",
            type: "file",
            textInputlabel: "IRF",
            inputStyle: {
              width: "490px",
              height: "57px",
            },
          },

          {
            name: "bankStatement",
            type: "file",
            textInputlabel: "Bank Statement",
            inputStyle: {
              width: "490px",
              height: "57px",
            },
          },

          {
            name: "paySlipMonth1",
            type: "file",
            textInputlabel: "Pay Slip for Month 1",
            inputStyle: {
              width: "490px",
              height: "57px",
            },
          },

          {
            name: "paySlipMonth2",
            type: "file",
            textInputlabel: "Pay Slip for Month 2",
            inputStyle: {
              width: "490px",
              height: "57px",
            },
          },

          {
            name: "paySlipMonth3",
            type: "file",
            textInputlabel: "Pay Slip for Month 3",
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
        }}
        buttonContainerStyle={{
          width: "100%",
          textAlign: "center",
        }}
      />
    </>
  );
}
export default AdditionalDetails;
