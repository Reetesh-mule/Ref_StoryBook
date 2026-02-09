import { Box, Grid, useMediaQuery } from "@mui/material";
import { useState } from "react";

import Heading from "../../Atoms/Heading/Heading";
import Button from "../../Atoms/Button/Button";

import type { FormProps } from "./Form.types";
import Icon from "../../Atoms/Icon/Icon";
import FieldRenderer from "./FieldRenderer";
import Checkbox from "../../Atoms/Checkbox/Checkbox";
import Link from "../../Atoms/Link/Link";

const Form: React.FC<FormProps> = ({
  title,
  titleStyle,
  subtitle,
  headerIcon,
  headerIconStyle,
  width = "400px",
  fields,

  checkbox,

  hyperLinks,
  hyperLinksContainerStyle,

  primaryButton,
  secondaryButton,
  buttonContainerStyle,
  onSubmit,
  containerStyle,
}) => {
  const [formState, setFormState] = useState<Record<string, string>>({});

  const isSmallScreen = useMediaQuery("(max-width:800px)");


  const handleChange = (name: string, value: any) => {
  setFormState((prev) => ({
    ...prev,
    [name]: value,
  }));
};

  const handleSubmit = () => {
    onSubmit?.(formState);
    primaryButton?.onClick?.();
  };

  return (
    <Box
      sx={{
        width,
        padding: 3,
        borderRadius: 2,
        boxShadow: 2,
        backgroundColor: "#fff",
        ...containerStyle,
      }}
    >
      <Icon icon={headerIcon} iconStyle={{ 
        textAlign : "center",
        ...headerIconStyle}}
        />
      <Heading variant="h5" label={title || ""} headingStyle={{
        textAlign : "center",
        marginBottom : "10px",
        ...titleStyle,
      }}/>
      {subtitle && (
        <Box sx={{ mt: 1, mb: 2, color: "text.secondary" }}>
          {subtitle}
        </Box>
      )}

      <Grid container spacing={2}>
        {fields.map((field) => (
          <Grid
            key={field.name}
            size={{
                xs:field.grid?.xs,
                sm:field.grid?.sm,
                md:field.grid?.md
            }}
          >    
            <FieldRenderer
              field={field}
              value={formState[field.name || ""] }
              onChange={(value) => handleChange(field.name || "", value)}
            />

          </Grid>
        ))}
      </Grid>

      {checkbox && (
        <Checkbox label={checkbox.label} name={checkbox.name} />
      )}
        
      <Box sx={buttonContainerStyle}>
        {primaryButton && (
          <Button
        label={primaryButton?.label || ""}
        onClick={handleSubmit}
        fullWidth={primaryButton?.fullWidth ?? true}
        buttonStyle={{ 
          mt: 3, 
          width: isSmallScreen ? "60%" : "100%",
              height: "4rem",
              textAlign: "center",
              padding:"0px 10px",
              backgroundColor:"#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
              boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.1)",
              transition: "background-color 0.3s ease, transform 0.2s ease",

             " &:hover": {
                backgroundColor: "#005bb5",
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.15)"
              },
          ...primaryButton?.buttonStyle }}
      />
        )}

      {secondaryButton && (
        <Button
          label={secondaryButton.label}
          onClick={secondaryButton.onClick}
          variant="text"
          fullWidth
          sx={{ mt: 1, ...secondaryButton.buttonStyle }}
        />
      )}
      </Box>

      <Box sx={{...hyperLinksContainerStyle}}>
        {hyperLinks?.map((hyperLink)=> {
        return(
          <Link 
            label={hyperLink.label} 
            href={hyperLink.href}
            target={hyperLink.target} 
            disabled={hyperLink.disabled} 
            underline = {hyperLink.underline} 
            linkStyle={hyperLink.hyperLinkStyle}
          />
        )
      })}
      </Box>

    </Box>
  );
};

export default Form;


