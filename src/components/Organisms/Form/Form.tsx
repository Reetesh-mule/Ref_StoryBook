import { Box, Grid, useMediaQuery } from "@mui/material";
import { useState } from "react";

import Heading from "../../Atoms/Heading/Heading";
import Button from "../../Atoms/Button/Button";

import type { FormProps } from "./Form.types";
import Icon from "../../Atoms/Icon/Icon";
import SelectOption from "../../Molecules/SelectOption/SelectOption";
import InputForm from "../../Molecules/InputField/InputField";

const Form: React.FC<FormProps> = ({
  title,
  titleSx,
  subtitle,
  headerIcon,
  headerIconSx,
  width = "400px",
  fields,
  fieldSx,
  primaryButton,
  secondaryButton,
  onSubmit,
  containerSx,
}) => {
  const [formState, setFormState] = useState<Record<string, string>>({});

  const isSmallScreen = useMediaQuery("(max-width:800px)");


  const handleChange =
    (name: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormState({ ...formState, [name]: e.target.value });
    };

  const handleSubmit = () => {
    onSubmit?.(formState);
    primaryButton.onClick?.();
  };

  return (
    <Box
      sx={{
        width,
        padding: 3,
        borderRadius: 2,
        boxShadow: 2,
        backgroundColor: "#fff",
        ...containerSx,
      }}
    >
      <Icon icon={headerIcon} sx={{ 
        textAlign : "center",
        ...headerIconSx}}
        />
      <Heading variant="h5" label={title} sx={{
        textAlign : "center",
        marginBottom : "10px",
        ...titleSx,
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
                xs:field.grid?.xs ?? 12,
                sm:field.grid?.sm,
                md:field.grid?.md
            }}
          >
            
            {field.type === "select" ? (
                <SelectOption
                  selectContainerSx={fieldSx}
                  label={field.label}
                  labelStyleSx={field.labelSx}
                  selectItem={field.options ?? []}
                  onChange={(value: string) =>
                    setFormState({ ...formState, [field.name]: value })
                  }
                  selectSx={field.sx}
                />
              ) : (
                <InputForm
                  name={field.name}
                  type={field.type ?? "text"}
                  label= {field.label}
                  textInputlabel = {field.textInputlabel}
                  gridXs={field.grid}
                  labelStyleSx={field.labelSx}
                  placeholder={field.placeholder}
                  disabled={field.disabled}
                  onChange={handleChange(field.name)}
                  inputContainerSx={fieldSx}
                  inputFieldSx={field.sx}
                />
              )}

          </Grid>
        ))}
      </Grid>

      <Button
        label={primaryButton.label}
        onClick={handleSubmit}
        fullWidth={primaryButton.fullWidth ?? true}
        sx={{ 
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
          ...primaryButton.sx }}
      />

      {secondaryButton && (
        <Button
          label={secondaryButton.label}
          onClick={secondaryButton.onClick}
          variant="text"
          fullWidth
          sx={{ mt: 1, ...secondaryButton.sx }}
        />
      )}
    </Box>
  );
};

export default Form;
