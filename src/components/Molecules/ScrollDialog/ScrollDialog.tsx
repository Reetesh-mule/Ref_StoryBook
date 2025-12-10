import React, { useRef, useState, useEffect } from "react";
import DialogButton from "../../Atoms/DialogButton/DialogButton";
import AtomDialog from "../../Atoms/Dialog/Dialog";
import AtomDialogTitle from "../../Atoms/DialogTitle/DialogTitle";
import AtomDialogContent from "../../Atoms/DialogContent/DialogContent";
import AtomDialogContentText from "../../Atoms/DialogContentText/DialogContentText";
import DialogAction from "../../Atoms/DialogButton/DialogButton";

import type { DialogProps } from "@mui/material/Dialog";

export interface ScrollDialogProps {
  buttonLabelPaper?: string;
  buttonLabelBody?: string;
}

const ScrollDialog: React.FC<ScrollDialogProps> = ({
  buttonLabelPaper = "scroll=paper",
  buttonLabelBody = "scroll=body",
}) => {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState<DialogProps["scroll"]>("paper");

  const handleClickOpen = (scrollType: DialogProps["scroll"]) => () => {
    setOpen(true);
    setScroll(scrollType);
  };

  const handleClose = () => setOpen(false);

  const descriptionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open) descriptionRef.current?.focus();
  }, [open]);

  return (
    <>
      <DialogButton onClick={handleClickOpen("paper")}>{buttonLabelPaper}</DialogButton>
      <DialogButton onClick={handleClickOpen("body")}>{buttonLabelBody}</DialogButton>

      <AtomDialog open={open} onClose={handleClose} scroll={scroll}>
        <AtomDialogTitle>Subscribe</AtomDialogTitle>

        <AtomDialogContent dividers={scroll === "paper"}>
          <AtomDialogContentText ref={descriptionRef} tabIndex={-1}>
            {[...new Array(30)]
              .map(
                () => `Cras mattis consectetur purus sit amet fermentum.
                Cras justo odio, dapibus ac facilisis in, egestas eget quam.`
              )
              .join("\n")}
          </AtomDialogContentText>
        </AtomDialogContent>

        <DialogAction>
          <DialogButton onClick={handleClose}>Cancel</DialogButton>
          <DialogButton onClick={handleClose}>Subscribe</DialogButton>
        </DialogAction>
      </AtomDialog>
    </>
  );
};

export default ScrollDialog;
