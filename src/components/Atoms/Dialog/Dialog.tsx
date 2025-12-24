import React from "react";
import Dialog  from "@mui/material/Dialog";
import type { DialogProps } from "@mui/material/Dialog";

export interface AtomDialogProps extends DialogProps {}

const AtomDialog: React.FC<AtomDialogProps> = (props) => {
  return <Dialog {...props} />;
};

export default AtomDialog;
