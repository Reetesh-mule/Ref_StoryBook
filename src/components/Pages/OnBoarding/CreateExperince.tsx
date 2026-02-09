import Form from "../../Organisms/Form/Form";

function CreateExperince() {
  return (
    <>
      <Form
        title="Create Experience"
        titleStyle={{}}
        containerStyle={{
          width: "550px",
        }}
        width="100%"
        fields={[
          {
            name: "nameEmployee",
            textInputlabel: "Name of Employee",
            type: "text",
            grid: { xs: 12 },
          },
          {
            name: "address",
            textInputlabel: "Address",
            type: "text",
            grid: { xs: 12 },
          },

          {
            name: "phone",
            textInputlabel: "Phone",
            type: "text",
            grid: { xs: 12 },
          },

          {
            name: "designation",
            textInputlabel: "Designation",
            type: "text",
            grid: { xs: 12 },
          },
          {
          name: "modeOfEmployement",
          noValue: "Mode Of Employement",
          type: "select",
          options : [
            {label :"Permanent", value :"Permanent"},
            {label :"Subcontractor", value : "Subcontractor"}, 
            {label :"Internship", value : "Internship"}
          ],
          grid: { xs: 12 },
        },
        {
            name: "from",
            textInputlabel: "From",
            type: "date",
            grid: { xs: 12 },
          },
          {
            name: "internship",
            textInputlabel: "Internship",
            type: "date",
            grid: { xs: 12 },
          },
          {
            name: "reasonForLeave",
            textInputlabel: "Reason for Leave",
            type: "text",
            grid: { xs: 12 },
          },

          {
            name: "numberOfReporter",
            textInputlabel: "Number Of Reporters",
            type: "text",
            grid: { xs: 12 },
          },

          {
            name: "employeeCode",
            textInputlabel: "Employee Code",
            type: "text",
            grid: { xs: 12 },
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
export default CreateExperince;
