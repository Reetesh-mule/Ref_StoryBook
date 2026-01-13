import Form from "../../Organisms/Form/Form";

const EditEmployeeFormUI = () => {
  return (
    <Form
      containerStyle={{
        width : "550px",
      }}
      title="Employee Details"
      width="100%"
      fields={[
        {
          name: "employeeId",
          label: "Employee ID :",
          type: "text",
          grid: { xs: 12},
        },
        {
          name: "contactNumber",
          label: "Contact Number :",
          type: "number",
          grid: { xs: 12 },
        },
        {
          name: "firstName",
          label: "First Name :",
          type: "text",
          grid: { xs: 12},
        },
        {
          name: "lastName",
          label: "Last Name :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "bank",
          label: "Bank :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "accountNumber",
          label: "Back Account Number :",
          type: "number",
          grid: { xs: 12 },
        },
        {
          name: "ProvidentFundNumber",
          label: "Provident Fund Number :",
          type: "number",
          grid: { xs: 12 },
        },
        {
          name: "IFSC",
          label: "IFSC :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "dateOfJoining",
          label: "Date of Joining :",
          type: "date",
          grid: { xs: 12 },
        },
        {
          name: "location",
          label: "Location :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "department",
          label: "Department :",
          type: "select",
          options : [
            {label :"HR", value :"hr"},
            {label :"Sales", value : "sales"}, 
            {label :"Software Development", value : "development"}
          ],
          grid: { xs: 12 },
        },
        {
          name: "Designation",
          label: "Designation :",
          type: "select",
          options : [
            {label :"Junior Engineer", value :"juniorEngineer"},
            {label :"Senior Engineer", value : "seniorEngineer"}, 
            {label :"Manager", value : "manager"},
            {label :"Marketing", value : "marketing"},
          ],
          grid: { xs: 12 },
        },
        {
          name: "role",
          label: "Role :",
          type: "select",
          options: [
            {label :"HR", value :"hr"},
            {label :"Admin", value : "admin"},
            { label :"Employee", value : "employee"},
            {label :"Super Admin", value : "super admin"},
            { label :"unregistered Employee", value : "unregisteredEmployee"},
          ],
          grid: { xs: 12},
        },
        {
          name: "email",
          label: "Email :",
          type: "email",
          grid: { xs: 12 },
        },
        {
          name: "project",
          label: "Project :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "employeeType",
          label: "Employee Type :",
          type: "select",
          options : [
            {label :"Full Time", value :"fullTime"},
            {label :"Part Time", value :"partTime"},
            {label :"Intern", value : "intern"}, 
            {label :"On Contract", value : "onContract"}
          ],
          grid: { xs: 12 },
        },
        {
          name: "gender",
          label: "Gender :",
          type: "select",
          options : [
            {label :"Male", value :"male"},
            {label :"Female", value :"female"},
          ],
          grid: { xs: 12 },
        },
        {
          name: "DOB",
          label: "Date of Birth :",
          type: "date",
          grid: { xs: 12 },
        },
        {
          name: "panCard",
          label: "Pan Card :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "aadharCard",
          label: "Aadhar Card :",
          type: "number",
          grid: { xs: 12 },
        },
        {
          name: "Supervisor Id",
          label: "Supervisor ID :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "country",
          label: "Country :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "state",
          label: "State :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "zipCode",
          label: "Zip Code :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "supervisorname",
          label: "Supervisor Name :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "totalExperience",
          label: "Total Experience :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "martialStatus",
          label: "Marital Status :",
          type: "select",
          options : [
            {label :"Married", value :"married"},
            {label :"Single", value :"single"},
          ],
          grid: { xs: 12 },
        },
        {
          name: "emergencyContactName",
          label: "Emergency Contact Name :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "emergencyContactNumber",
          label: "Emergency Contact Number :",
          type: "number",
          grid: { xs: 12 },
        },
        {
          name: "emergencyContactRelationship",
          label: "Emergency Contact Relationship :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "permanentAddress",
          label: "Permanent Address :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "currentAddress",
          label: "Current Address :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "city",
          label: "City :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "passportNumber",
          label: "Passport Number :",
          type: "number",
          grid: { xs: 12 },
        },
        {
          name: "passportExpiryDate",
          label: "Passport Expiry Date :",
          type: "date",
          grid: { xs: 12 },
        },
        {
          name: "drivingLicenceNumber",
          label: "Driving Licence Number :",
          type: "number",
          grid: { xs: 12 },
        },
        {
          name: "educationalQualification",
          label: "Educational Qualification :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "bankBranch",
          label: "Bank Branch :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "bankBranchAddress",
          label: "Bank Branch Address :",
          type: "text",
          grid: { xs: 12 },
        },
        {
          name: "passwprd",
          label: "Password :",
          type: "text",
          grid: { xs: 12 },
        },
      ]}

      primaryButton={{
        label: "Create Employee",
        fullWidth: true,
        buttonStyle: {
          height: "4rem",
          backgroundColor: "#007bff",
          color: "white",
          fontSize: "14px",
          fontWeight: 500,
          borderRadius: "4px",
          boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.1)",
          transition: "background-color 0.3s ease, transform 0.2s ease",
          "&:hover": {
            backgroundColor: "#005bb5",
            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.15)",
          },
        },
      }}
      onSubmit={(data) => {
        console.log("Form Data (UI only):", data);
      }}
    />
  );
};

export default EditEmployeeFormUI;
