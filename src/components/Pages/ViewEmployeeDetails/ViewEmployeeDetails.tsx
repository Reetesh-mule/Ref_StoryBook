import styled from "styled-components";
import EmployeeDetailsGrid from "../../Organisms/EmployeeDetailsGrid/EmployeeDetailsGrid";

const Page = styled.div`
  max-width: 1300px;
  margin: auto;
  padding: 40px 20px;
  background: #f8f9fa;
  border-radius: 16px;
`;

const BackButton = styled.button`
  margin-bottom: 20px;
  cursor: pointer;
`;

const ViewEmployeeDetailsPage = () => {
  const sections = [
    {
      title: "Personal Information",
      items: [
        { label: "Name", value: "Harshal Khairnar" },
        { label: "Email", value: "harshal@gmail.com" },
        { label: "DOB", value: "30/02/1204" },
        { label: "Gender", value: "Other" },
        { label: "status", value: "Divorce" },
        { label: "Location", value: "Pune" },
        { label: "Personal Number", value: "300212040101" },
      ],
    },
    {
      title: "Contact Information",
      items: [
        { label: "Phone:", value: "1211211212" },
        { label: "Emergency Contact:", value: "1081102581" },
        { label: "Emergency Relationship:", value: "10010811021" },
        { label: "Emergency email:", value: "harshal@gmail.com" },
        { label: "Permanent Address", value: "Pune" },
        { label: "Current Address", value: "Pune" },
      ],
    },
    {
      title: "Employment Details",
      items: [
        { label: "Department:", value: "IT" },
        { label: "Designation:", value: "Software Developer" },
        { label: "Manager:", value: "Alice Smith" },
        { label: "Supervisor:", value: "John doe" },
        { label: "TotalExperience:", value: "2+ year" },
        { label: "Date of Joining:", value: "30/02/0001" },
        { label: "Project:", value: "Inhouse" },
        { label: "Employee Type:", value: "Senior Developer" },
      ],
    },
    {
      title: "Back Details",
      items: [
        { label: "Bank Name:", value: "HDFC Bank India" },
        { label: "AccountNumber:", value: "48444435286184" },
        { label: "IFSC Code:", value: "HDFCN0775" },
        { label: "Branch:", value: "Pune" },
        { label: "Branch Address:", value: "Hijewadi, Pune -431102" },
      ],
    },
    {
      title: "Other Information",
      items: [
        { label: "PAN Card:", value: "HDFC564C" },
        { label: "Aadhar Card:", value: "2532553235343" },
        { label: "Passport Number:", value: "HDFCN0775" },
        { label: "Passport Expiry Date:", value: "30/02/0001" },
        { label: "Driving License:", value: "431102" },
        { label: "License Expiry Date:", value: "30/02/0001" },
      ],
    },
    {
      title: "Educational Details",
      items: [
        { label: "Education:", value: "HDFC564C" },
      ],
    },
   
  ];

  return (
    <Page>
      <BackButton>⬅ Back</BackButton>
      <EmployeeDetailsGrid sections={sections} />
    </Page>
  );
};

export default ViewEmployeeDetailsPage;
