
import React from "react";
import { Box } from "@mui/material";
import Paragraph from "../../Atoms/Paragraph/Paragraph";
import Button from "../../Atoms/Button/Button";

export interface DeleteModalProps {
  /* Visibility */
  open: boolean;

  /* Content */
  title: string;
  description: string;
  cancelLabel: string;
  confirmLabel: string;

  /* Actions */
  onCancel?: () => void;
  onDelete?: () => void;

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

const DeleteModal: React.FC<DeleteModalProps> = ({
  open,
  title,
  description,
  cancelLabel,
  confirmLabel,
  onCancel,
  onDelete,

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
          width: 380,
          backgroundColor: "#fff",
          borderRadius: 1,
          overflow: "hidden",
          ...containerSx,
        }}
      >
        {/* Header */}
        <Box
          sx={{
            px: 2,
            py: 1.3,
            ...headerSx,
          }}
        >
          <Paragraph
            label={title}
            sx={{
              fontSize: "1.25rem",
              fontWeight: 500,
              ...titleSx,
            }}
          />
        </Box>

        {/* Body */}
        <Box
          sx={{
            px: 2,
            py: 0,
            ...bodySx,
          }}
        >
          <Paragraph
            label={description}
            sx={{
              fontSize: "1rem",
              ...descriptionSx,
            }}
          />
        </Box>

        {/* Footer */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 1,
            px: 2,
            py: 1.5,
            marginTop : "20px",
            ...footerSx,
          }}
        >
          <Button
            label={cancelLabel}
            onClick={onCancel}
            sx={{
              backgroundColor: "transparent",
              border: "1px solid #1976d2",
              color: "#1976d2",
              textTransform: "none",
              ...cancelButtonSx,
            }}
          />

          <Button
            label={confirmLabel}
            onClick={onDelete}
            sx={{
              backgroundColor: "#d32f2f",
              color: "#fff",
              padding : "0px 12px",
              textTransform: "none",
              ...confirmButtonSx,
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default DeleteModal;
