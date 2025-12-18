import { Box,  Container, Dialog, Grid, useMediaQuery } from "@mui/material";
import { ButtonStyle, Button, PayslipStyle, PayslipTop } from '../../Molecules/Employee/PaymentSlip.style';
import { IoArrowBack } from "react-icons/io5";
import InputForm from "../../Molecules/InputForm/InputForm";
import SelectOption from "../../Molecules/SelectOption/SelectOption";


function EditEmployee({isEdit = false}) {
    
    const isSmallScreen = useMediaQuery('(max-width:800px)')
    return(
        <>
        <Dialog open={true} scroll="paper">
            <PayslipStyle >
                <Container style={{ minWidth: isSmallScreen ? '18rem' : '' }} maxWidth="lg">
                    <PayslipTop style={{marginTop:'10px'}} >
                        <span style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '3rem', borderRadius: '100%', marginLeft: '1rem', cursor: 'pointer' }} className='ignore-click-outside'>
                            <IoArrowBack  />
                        </span>

                            <span style={{ width: '100%',fontSize: isSmallScreen ? '1rem' : '1.5em', fontWeight: 'normal', marginLeft: isSmallScreen ? '-54px' : '-44px' }}>
                               {isEdit ? "Update Employee": "Create Employee"} 
                            </span>
                    </PayslipTop>
                    <Box>
                        <Grid  container spacing={8}>
                            <InputForm label="Employee ID" type="text" name="Employee ID"/>
                            <InputForm label="Contact Number" type="number" name="contact number"/>
                            <InputForm label="First Name" type="text" name="fName"/>
                            <InputForm label="Last Name" type="text" name="lName"/>
                            <InputForm label="Bank" type="text" name="bank"/>
                            <InputForm label="Back Account Number" type="text" name="accountNumber"/>
                            <InputForm label="Provident Fund Number" type="text" name="ProvidentFundNumber"/>
                            <InputForm label="IFSC" type="text" name="IFSC"/>
                            <InputForm label="Date of Joining" type="date" name="dateOfJoining"/>
                            <InputForm label="Location" type="text" name="location"/>
                            <SelectOption noValue="Departement" label="Departement" selectItem={["HR", "Engineering", "Marketing"]}/>
                            <SelectOption noValue="Designation" label="Designation" selectItem={["Junior Engineer", "Senior Engineer", "Manager","Marketing"]}/>
                            <SelectOption noValue="Role" label="Role" selectItem={["HR", "Super Admin", "Admin", "Employee", "Unregistered employee"]}/>
                            <InputForm label="Email" type="email" name="email"/>
                            <InputForm label="Project" type="text" name="project"/>
                            <SelectOption label="Employee Type" selectItem={["Full Time", "Part Time", "Intern", "On Contract"]}/>
                            <SelectOption label="Gender" selectItem={["Male", "Female"]}/>
                            <InputForm label="Date of Birth" type="date" name="dateofbirth"/>
                            <InputForm label="Pan Card" type="text" name="PanCard"/>
                            <InputForm label="Aadhar Card" type="number" name="AadharCard"/>
                            <InputForm label="Supervisor Id" type="text" name="SupervisorId"/>
                            <InputForm label="Country" type="text" name="Country"/>
                            <InputForm label="State" type="text" name="State"/>
                            <InputForm label="Zip code" type="text" name="Zipcode"/>
                            <InputForm label="Supervisor Name" type="text" name="SupervisorName"/>
                            <InputForm label="Total Experience" type="number" name="TotalExperience"/>
                            <SelectOption noValue="Marital status" label="Marital Status" selectItem={["Married", "Single"]}/>
                            <InputForm label="Emergency Contact Name" type="text" name="EmergencyContactName"/>
                            <InputForm label="Emergency Contact Number" type="number" name="EmergencyContactNumber"/>
                            <InputForm label="Emergency Contact Relationship" type="text" name="EmergencyContactRelationship"/>
                            <InputForm label="Permanent Address" type="text" name="PermanentAddress"/>
                            <InputForm label="Current Address" type="text" name="CurrentAddress"/>
                            <InputForm label="City" type="text" name="city"/>
                            <InputForm label="Passport Number" type="number" name="PassportNumber"/>
                            <InputForm label="Passport Expiry Date" type="date" name="PassportExpiryDate"/>
                            <InputForm label="Driving License Number" type="number" name="DrivingLicenseNumber"/>
                            <InputForm label="Driving License Expiry Date" type="date" name="DrivingLicenseExpiryDate"/>
                            <InputForm label="Educational Qualification" type="text" name="EducationalQualification"/>
                            <InputForm label="Bank Branch" type="text" name="BankBranch"/>
                            <InputForm label="Bank Branch Address" type="text" name="BankBranchAddress"/>
                            <InputForm label="Password" type="password" name="Password"/>
                            
                            <ButtonStyle>
                                    <Button
                                        data-testid="submit-button"
                                        className='ignore-click-outside'
                                        color="primary"
                                        type="submit"
                                        style={{ width: isSmallScreen ? '100%' : '60%', height: '4rem', marginLeft: '32px' }}
                                    >
                                        {isEdit ? "Update Employee": "Create Employee"}
                                    </Button>
                            </ButtonStyle>
                        </Grid>
                    </Box>
                </Container>
            </PayslipStyle>
        </Dialog>
        </>
    )
}
export default EditEmployee;