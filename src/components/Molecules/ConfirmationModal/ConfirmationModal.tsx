import React from "react";
import Paragraph from "../../Atoms/Paragraph/Paragraph";
import Button from "../../Atoms/Button/Button";
import { Box } from "@mui/material";

export interface ConfirmationModalProps {
  /* Visibility */
  open: boolean;

  /* Text content */
  title: string;
  description: string;
  cancelLabel: string;
  confirmLabel: string;

  /* Actions */
  onCancel?: () => void;
  onConfirm?: () => void;

  /* Styling */
  overlaySx?: object;
  containerSx?: object;
  headerSx?: object;
  bodySx?: object;
  footerSx?: object;

  titleSx?: object;
  descriptionSx?: object;

  cancelButtonSx?: object;
  confirmButtonSx?: object;
}

 const cancelButtonClicked = ()=>{
    alert("Cancel button Clicked")
  }

   const submitButtonClicked = ()=>{
    alert("Submit button Clicked")
  }


const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  open,
  title,
  description,
  cancelLabel,
  confirmLabel,
  onCancel= cancelButtonClicked,
  onConfirm = submitButtonClicked,

  overlaySx,
  containerSx,
  headerSx,
  bodySx,
  footerSx,

  titleSx,
  descriptionSx,

  cancelButtonSx,
  confirmButtonSx,
}) => {
  if (!open) return null;

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(0,0,0,0.4)",
        zIndex: 1300,
        ...overlaySx,
      }}
    >
      <Box
        sx={{
          width: 500,
          backgroundColor: "#fff",
          borderRadius: 2,
          overflow: "hidden",
          ...containerSx,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 2,
            py: 1.5,
            borderBottom: "1px solid #e0e0e0",
            ...headerSx,
          }}
        >
          <Paragraph
            label={title}
            sx={{ fontSize: "1.5rem",  fontWeight: 500,  ...titleSx,}}
          />
          <Box sx={{ cursor: "pointer" }} onClick={onCancel}> ✕ </Box>
        </Box>

        <Box
          sx={{  px: 2,  py: 2,  ...bodySx,}}
        >
          <Paragraph
            label={description}
            sx={{ fontSize: "1rem",  ...descriptionSx,}}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 1,
            px: 2,
            py: 1.5,
            borderTop: "1px solid #e0e0e0",
            ...footerSx,
          }}
        >
          <Button
            label={cancelLabel}
            onClick={onCancel}
            sx={{  backgroundColor: "#757575",  color: "#fff",  ...cancelButtonSx,}}
          />
          <Button
            label={confirmLabel}
            onClick={onConfirm}
            sx={{  backgroundColor: "#1976d2",  color: "#fff",  ...confirmButtonSx,}}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default ConfirmationModal;
