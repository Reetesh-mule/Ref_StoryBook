
import React from "react";
import Dialog from "../../Molecules/DialogBox/Dialog";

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
  open = true,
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
    <Dialog 
      open= {true}
      title="Delete Employee Appraisal"
      headerStyle={{ px: 2, py: 1.3,}}
      titleStyle={{fontSize: "1.25rem", fontWeight: 500,}}
      description="Are you sure you want to delete this employee?"
      descriptionStyle={{fontSize: "1rem",}}
      actions={[
        {
        label: "Cancel",
        onClick: onCancel,
        buttonStyle : {
          backgroundColor: "transparent",
          border: "1px solid #1976d2",
          color: "#1976d2",
          textTransform: "none",
        }
      },
      {
        label: "Delete",
        variant: "danger",
        onClick: onDelete,
        buttonStyle : {
          backgroundColor: "#d32f2f",
          color: "#fff",
          padding : "0px 12px",
          textTransform: "none",
        }
      },
      ]}
    />
  );
};

export default DeleteModal;
