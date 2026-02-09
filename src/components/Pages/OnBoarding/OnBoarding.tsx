import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Box } from "@mui/material";
import Button from "../../Atoms/Button/Button";
import ExperienceDetails from "./ExperienceDetails";
import AdditionalDetails from "./AdditionalDetails";
import PersonalDetails from "./PersonalDetails";
import EducationDetails from "./EducationDetails";
import { useState } from "react";

function OnBoarding() {
    const [isPersonalDetailsAvailable, setIsPersonalDetailsAvailable] = useState(false);

    const handlePersonalDetailsSuccess = () => {
    setIsPersonalDetailsAvailable(true);
  };

  return (
    <>
      <div>
        <Accordion
          defaultExpanded
          style={{
            marginBottom: "10px",
            borderRadius: "10px",
            marginLeft: "35px",
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
            style={{
              backgroundColor: "#EAEAEA",
              color: "#000000DE",
              textAlign: "center",
              fontSize: "24px",
              borderRadius: "10px 10px 0 0",
            }}
          >
            Personal Details
          </AccordionSummary>
          <AccordionDetails style={{ margin: "auto", padding: "0rem 2rem" }}>
            <PersonalDetails onSuccess={handlePersonalDetailsSuccess} />
          </AccordionDetails>
        </Accordion>

        <Accordion
          disabled={!isPersonalDetailsAvailable}
          style={{
            marginBottom: "10px",
            borderRadius: "10px",
            marginLeft: "35px",
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
            style={{
              backgroundColor: "#EAEAEA",
              color: "#000000DE",
              textAlign: "center",
              fontSize: "24px",
              borderRadius: "10px 10px 0 0",
            }}
          >
            Educational Details
          </AccordionSummary>
          <AccordionDetails style={{ margin: "auto", padding: "0rem 2rem" }}>
           <EducationDetails />
          </AccordionDetails>
        </Accordion>

       <Accordion
          disabled={!isPersonalDetailsAvailable}
          style={{
            marginBottom: "10px",
            borderRadius: "10px",
            marginLeft: "35px",
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
            style={{
              backgroundColor: "#EAEAEA",
              color: "#000000DE",
              textAlign: "center",
              fontSize: "24px",
              borderRadius: "10px 10px 0 0",
            }}
          >
            Experience Details
          </AccordionSummary>
          <AccordionDetails style={{ margin: "auto", padding: "0rem 2rem" }}>
            <Box sx={{textAlign : "center"}}>
              <Button 
                label="Create New Experience"
                buttonStyle={{
                  color: "white",
                  backgroundColor : "#1263b4",
                  marginTop : "20px"
                }}
              />
            </Box>

            <ExperienceDetails />
          </AccordionDetails>
        </Accordion>

        <Accordion
          disabled={!isPersonalDetailsAvailable}
          style={{
            marginBottom: "10px",
            borderRadius: "10px",
            marginLeft: "35px",
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
            style={{
              backgroundColor: "#EAEAEA",
              color: "#000000DE",
              textAlign: "center",
              fontSize: "24px",
              borderRadius: "10px 10px 0 0",
            }}
          >
            Additonal Details
          </AccordionSummary>
          <AccordionDetails style={{ margin: "auto", padding: "0rem 2rem" }}>
            <AdditionalDetails />
          </AccordionDetails>
        </Accordion>
      </div>
    </>
  );
}
export default OnBoarding;
