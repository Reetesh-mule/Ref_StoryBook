import Link from "../../Atoms/Link/Link";
import DetailCard from "../../Molecules/DetailCard/DetailCard";

function ViewDetails() {
  return (
    <>
      <DetailCard
        title="Personal Information"
        items={[
          { label: "Name", value: "Harshal Khairnar" },
          { label: "DOB", value: "30/02/2000" },
          { label: "Marital Status", value: "Unmarried" },
          { label: "Email", value: <Link label="harshal@gmail.com" href="#"/> },
          { label: "ID Proof Type", value: "pan" },
          { label: "ID Number", value: "ABCDE1234F" },
          { label: "Social Media URL", value: <Link label="open" href="#"/> },
          { label: "Current Address", value: "123 Main St, City, Country" },
          { label: "Permanent Address", value: "456 Elm St, City, Country" },
          { label: "Aadhar Card", value: <Link label="open" href="#"/> },
          { label: "Pan Card", value: <Link label="open" href="#"/> },
          { label: "Passport", value: <Link label="open" href="#"/> },
          { label: "Photo", value: <Link label="open" href="#"/> },
         
        ]}
        cardStyle={{
          width: "100%",
          padding: "20px",
          backgroundColor: "#ffffff",
          border: "1px solid #e0e0e0",
          borderRadius: "12px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
          fontFamily:" 'Roboto', 'Helvetica', 'Arial', sans-serif"
        }}
        headerStyle={{
          fontSize: "2.125rem",
          marginBottom: "12px",
          padding: "16px",
          color: "#333",
          backgroundColor: "#ececec",
          borderBottom: "2px solid #f0f2f5",
          paddingBottom: "8px",
        }}
        rowStyle={{
            display: "flex",
            borderBottom: "1px solid rgba(224, 224, 224, 1)",
            padding : "16px"
        }}
        labelStyle={{
            width: "400px",
        }}
        valueStyle={{
            color: "rgb(51, 51, 51)"
        }}
      />

      <DetailCard
        title="Education Details"
        items={[
          { label: "10th board", value: "State Board" },
          { label: "10th Institute", value: "High School" },
          { label: "10th Start Date", value: "26/06/2020" },
          { label: "10th End Date", value: "2/03/2021" },          
          { label: "10th Marks", value: "91.90" },          
          { label: "10th Marksheet", value: <Link label="open" href="#"/> },
          
          { label: "12th board", value: "Central Board" },
          { label: "12th Institute", value: "Senior Secondary School" },
          { label: "12th Start Date", value: "26/06/2022" },
          { label: "12th End Date", value: "2/03/2023" },          
          { label: "12th Marks", value: "71.90" },          
          { label: "12th Marksheet", value: <Link label="open" href="#"/> },

          { label: "UG Course", value: "BE" },
          { label: "UG Institute", value: "College of Example" },
          { label: "UG University", value: "University of Example" },
          { label: "UG Specilization", value: "Computer Science" },
          { label: "UG Start Date", value: "26/06/2020" },
          { label: "UG End Date", value: "2/03/2021" },          
          { label: "UG Marks", value: "91.90" },          
          { label: "UG Marksheet", value: <Link label="open" href="#"/> },
          { label: "UG Degree", value: <Link label="open" href="#"/> },

          { label: "PG Course", value: "ME" },
          { label: "PG Institute", value: "College of Example" },
          { label: "PG University", value: "University of Example" },
          { label: "PG Specilization", value: "Software Engineering" },
          { label: "PG Start Date", value: "26/06/2020" },
          { label: "PG End Date", value: "2/03/2021" },          
          { label: "PG Marks", value: "91.90" },          
          { label: "PG Marksheet", value: <Link label="open" href="#"/> },
          { label: "PG Degree", value: <Link label="open" href="#"/> },
         
        ]}
        cardStyle={{
          width: "100%",
          padding: "20px",
          backgroundColor: "#ffffff",
          border: "1px solid #e0e0e0",
          borderRadius: "12px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
          fontFamily:" 'Roboto', 'Helvetica', 'Arial', sans-serif"
        }}
        headerStyle={{
          fontSize: "2.125rem",
          marginBottom: "12px",
          padding: "16px",
          color: "#333",
          backgroundColor: "#ececec",
          borderBottom: "2px solid #f0f2f5",
          paddingBottom: "8px",
        }}
        rowStyle={{
            display: "flex",
            borderBottom: "1px solid rgba(224, 224, 224, 1)",
            padding : "16px"
        }}
        labelStyle={{
            width: "400px",
        }}
        valueStyle={{
            color: "rgb(51, 51, 51)"
        }}
      />

      <DetailCard
        title="Experience Details"
        items={[
          { label: "Employer Name", value: "TechNeutron" },
          { label: "Address", value: "403  Gera Imperium," },
          { label: "Telphone Number", value: "+91 1234567890" },
          { label: "Designation", value: "Software Developer" },
          { label: "Type of Employement", value: "internship" },
          { label: "Start Date", value: "30/02/2024" },
          { label: "End Date", value: "27/12/2025" },
          { label: "Experience Reason to Leave", value: "Career Growth" },
          { label: "Experience Number of Reportees", value: "10" },
          { label: "Experience Number ", value: "Tech123" },
         
        ]}
        cardStyle={{
          width: "100%",
          padding: "20px",
          backgroundColor: "#ffffff",
          border: "1px solid #e0e0e0",
          borderRadius: "12px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
          fontFamily:" 'Roboto', 'Helvetica', 'Arial', sans-serif"
        }}
        headerStyle={{
          fontSize: "2.125rem",
          marginBottom: "12px",
          padding: "16px",
          color: "#333",
          backgroundColor: "#ececec",
          borderBottom: "2px solid #f0f2f5",
          paddingBottom: "8px",
        }}
        rowStyle={{
            display: "flex",
            borderBottom: "1px solid rgba(224, 224, 224, 1)",
            padding : "16px"
        }}
        labelStyle={{
            width: "400px",
        }}
        valueStyle={{
            color: "rgb(51, 51, 51)"
        }}
      />

      <DetailCard
        title="Additional Details"
        items={[
          { label: "Personal Strengh", value: "Strong problem-solving skills, effective communication" },
          { label: "Area for improvement", value: "Time Management" },
          { label: "Career Goals", value: "To become a lead developer in the next 5 years" },
          { label: "Expectation for Job", value: "Opportunities for growth and learning" },
          { label: "Achievement", value: "Developed a successful app with over 100,000 downloads" },
          { label: "Interests", value: "Coding, reading tech blogs, hiking" },
          { label: "Nationality", value: "Amerian" },
          { label: "Passport No.", value: "A12345678" },
          { label: "Rejected visa", value: "Yes" },
          { label: "Details for the Rejected visa", value: "NA" },
          { label: "Green Card", value: "Yes" },
          { label: "Green Card Details", value: "Green card valid until 2030" },
          { label: "Overseas Assignment", value: "yes" },
          { label: "Details on Overseas Assignment", value: "Assigned to projects in Europe for 6 months" },
          { label: "Already applied", value: "Yes" },
          { label: "application Date", value: "30/02/2024" },
          { label: "relative in company", value: "Yes" },
          { label: "Details about relative", value: "N/A" },
          { label: "illness in five years", value: "Yes" },
          { label: "Details about disease", value: "N/A" },
          { label: "arrested for crime", value: "No" },
          { label: "Offer letter form another company", value: "No" },
          { label: "Preffered place to work", value: "San Francisco, CA" },
          { label: "End Date", value: "27/12/2025" },
          { label: "Experience Reason to Leave", value: "Career Growth" },
          { label: "Experience Number of Reportees", value: "10" },
          { label: "Experience Number ", value: "Tech123" },
         
        ]}
        cardStyle={{
          width: "100%",
          padding: "20px",
          backgroundColor: "#ffffff",
          border: "1px solid #e0e0e0",
          borderRadius: "12px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
          fontFamily:" 'Roboto', 'Helvetica', 'Arial', sans-serif"
        }}
        headerStyle={{
          fontSize: "2.125rem",
          marginBottom: "12px",
          padding: "16px",
          color: "#333",
          backgroundColor: "#ececec",
          borderBottom: "2px solid #f0f2f5",
          paddingBottom: "8px",
        }}
        rowStyle={{
            display: "flex",
            borderBottom: "1px solid rgba(224, 224, 224, 1)",
            padding : "16px"
        }}
        labelStyle={{
            width: "400px",
        }}
        valueStyle={{
            color: "rgb(51, 51, 51)"
        }}
      />

      <DetailCard
        title="Additional Documents"
        items={[
          { label: "CV", value: <Link label="View resume" href="#"/> },  
          { label: "CAF-Formula", value: <Link label="View CAF -Formula" href="#"/> },  
          { label: "IRF-Formular", value: <Link label="View IRF-Formular" href="#"/> },  
          { label: "Bank Statement", value: <Link label="View bank statement" href="#"/> },  
          { label: "Payroll Month 1", value: <Link label="View pay slip" href="#"/> },  
          { label: "Payroll Month 2", value: <Link label="View pay slip" href="#"/> },  
          { label: "Payroll Month 3", value: <Link label="View pay slip" href="#"/> },  
        ]}
        cardStyle={{
          width: "100%",
          padding: "20px",
          backgroundColor: "#ffffff",
          border: "1px solid #e0e0e0",
          borderRadius: "12px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
          fontFamily:" 'Roboto', 'Helvetica', 'Arial', sans-serif"
        }}
        headerStyle={{
          fontSize: "2.125rem",
          marginBottom: "12px",
          padding: "16px",
          color: "#333",
          backgroundColor: "#ececec",
          borderBottom: "2px solid #f0f2f5",
          paddingBottom: "8px",
        }}
        rowStyle={{
            display: "flex",
            borderBottom: "1px solid rgba(224, 224, 224, 1)",
            padding : "16px"
        }}
        labelStyle={{
            width: "400px",
        }}
        valueStyle={{
            color: "rgb(51, 51, 51)"
        }}
      />
    </>
  );
}
export default ViewDetails;
