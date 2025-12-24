import styled from "styled-components";
import Heading from "../../Atoms/Heading/Heading";


const Container = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  padding: 40px 20px;
  background-color: #f8f9fa;
  border-radius: 16px;
  font-family: "Roboto", "Helvetica", "Arial", sans-serif;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    padding: 20px 10px;
    max-width: 95%;
  }
`;

const DetailContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  margin-bottom: 20px;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const DetailItem = styled.div`
  flex: 1 1 200px;
  padding: 20px;
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s, box-shadow 0.3s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  }

  h3 {
    font-size: 22px;
    margin-bottom: 12px;
    color: #333;
    border-bottom: 2px solid #f0f2f5;
    padding-bottom: 8px;
  }

  p {
    font-size: 16px;
    color: #555;
    margin-bottom: 8px;

    span.label {
      font-weight: bold;
      color: #333;
    }

    span.value {
      color: #666;
    }
  }
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 30px;
  font-size: 28px;
  color: #222;
  border-bottom: 2px solid #e0e0e0;
  padding-bottom: 10px;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

const BackButton = styled.button`
  margin-bottom: 20px;
  margin-right: 20px;
  color: #333;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  &:hover {
    background-color: #e6e6e6;
  }
`;

const ViewEmployeeDetails = ()=>{

    return(
        <>
        <Container>
            <BackButton>
                <h3>&#129028;</h3>
            </BackButton>
            <Title>Employee Details</Title>

            <DetailContainer>
                <DetailItem>
                    <Heading label="Personal Information" typeHeading="h3"/>
                    <p><span className="label">Name:</span><span className="value">Harshal Khairnar</span></p>
                    <p><span className="label">Email:</span><span className="value">harshalkhairnar3@gmailcom</span></p>
                    <p><span className="label">Dob:</span><span className="value">30/02/1204</span></p>
                    <p><span className="label">Gender:</span><span className="value">other</span></p>
                    <p><span className="label">status:</span><span className="value">Single</span></p>
                    <p><span className="label">Location:</span><span className="value">Pune</span></p>
                    <p><span className="label">Personal Number:</span><span  className="value">01010101010</span></p>
                </DetailItem>

                <DetailItem>
                    <Heading label="Contact Information" typeHeading="h3"/>
                    <p><span className="label">Phone:</span><span className="value">01010101010</span></p>
                    <p><span className="label">Emergency Contact:</span><span className="value">01010101010</span></p>
                    <p><span className="label">Emergency Relationship:</span><span className="value">3002120424</span></p>
                    <p><span className="label">Emergency Email:</span><span className="value">other@rmail.com</span></p>
                    <p><span className="label">Permanent Address:</span><span className="value">Pune</span></p>
                    <p><span className="label">CurrentAddress:</span><span className="value">Pune</span></p>
                </DetailItem>

                <DetailItem>
                    <Heading label="Employment Details" typeHeading="h3"/>
                    <p><span className="label">Department:</span><span className="value">IT</span></p>
                    <p><span className="label">Designation:</span><span className="value">Software Developer</span></p>
                    <p><span className="label">Manager:</span><span className="value">Alice Smith</span></p>
                    <p><span className="label">Supervisor:</span><span className="value">John doe</span></p>
                    <p><span className="label">TotalExperience:</span><span className="value">2+ year</span></p>
                    <p><span className="label">DateofJoining:</span><span className="value">30/02/0001</span></p>
                    <p><span className="label">Project:</span><span className="value">Inhouse</span></p>
                    <p><span className="label">Employee Type:</span><span className="value">Senior Developer</span></p>
                </DetailItem>

                <DetailItem>
                    <Heading label="Back Details" typeHeading="h3"/>
                    <p><span className="label">Bank Name:</span><span className="value">HDFC Bank India</span></p>
                    <p><span className="label">AccountNumber:</span><span className="value">2532553235343</span></p>
                    <p><span className="label">IFSCCode:</span><span className="value">HDFCN0775</span></p>
                    <p><span className="label">Branch:</span><span className="value">Pune</span></p>
                    <p><span className="label">BranchAddress:</span><span className="value">Hijewadi, Pune -431102</span></p>
                </DetailItem>

                <DetailItem>
                    <Heading label="Other Information" typeHeading="h3"/>
                    <p><span className="label">PAN Card:</span><span className="value">HDFC564C</span></p>
                    <p><span className="label">Aadhar Card:</span><span className="value">2532553235343</span></p>
                    <p><span className="label">Passport Number:</span><span className="value">HDFCN0775</span></p>
                    <p><span className="label">Passport Expiry Date:</span><span className="value">30/02/0001</span></p>
                    <p><span className="label">Driving License:</span><span className="value">431102</span></p>
                    <p><span className="label">License Expiry Date:</span><span className="value">30/02/0001</span></p>
                </DetailItem>

                <DetailItem>
                    <Heading label="EducationalDetails" typeHeading="h3"/>
                    <p><span className="label">Education:</span><span className="value">HDFC564C</span></p>
                 </DetailItem>
            </DetailContainer>
        </Container>
        </>
    )
}
export default ViewEmployeeDetails;