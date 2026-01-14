import React from "react";

export type DialogVariant = "confirmation" | "delete" | "info" | "custom";

export interface DialogAction {
  label: string;
  onClick?: () => void;
  color?: string;
  variant?: "primary" | "secondary" | "danger";
  buttonStyle?: object;
}

export interface DialogProps {
  open: boolean;

  /* Content */
  title?: string;
  description?: React.ReactNode;
  icon?: React.ReactNode;

  /* Behaviour */
  variant?: DialogVariant;
  onClose?: () => void;

  /* Actions */
  actions?: DialogAction[];

  /* Layout */
  width?: number;

  /* Styling */
  overlayStyle?: object;
  containerStyle?: object;
  headerStyle?: object;
  bodyStyle?: object;
  footerStyle?: object;

  titleStyle?: object;
  descriptionStyle?: object;
}
