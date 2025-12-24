import React from "react";
import Button from "@mui/material/Button";

export interface AtomButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

const AtomButton: React.FC<AtomButtonProps> = ({ children, onClick }) => {
  return <Button onClick={onClick}>{children}</Button>;
};

export default AtomButton;
