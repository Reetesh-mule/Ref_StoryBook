import React from "react";
import Dialog from "../../Molecules/DialogBox/Dialog";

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
  open = true,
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
    <Dialog 
      open={true}
      title="Are you sure?"
      titleStyle={{ fontSize: "1.5rem",  fontWeight: 500, }}
      onClose={() => alert("Dialog closed")}
      description= "You won't be able to revert this!"
      descriptionStyle={{}}
      actions={[
        {
        label: "Cancel",
        variant: "secondary",
        onClick: onCancel,
        buttonStyle : {
          backgroundColor: "#757575",
          textTransform: "capitalize",
        }
      },
      {
        label: "Yes, submit it!",
        
        onClick: onConfirm,
        buttonStyle : {
           backgroundColor: "#1976d2",
           textTransform: "capitalize",
        }
      },
      ]}
    />
  );
};

export default ConfirmationModal;
