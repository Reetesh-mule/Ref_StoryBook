import React from "react";
import Button from "../../Atoms/Button/Button";
import { Box } from "@mui/material";

export interface GroupOfButtonsProps {
  boxArray: string[];

  /** Layout */
  direction?: "row" | "column";
  align?: "flex-start" | "center" | "flex-end";

  /** Button behavior */
  disabled?: boolean;
  onButtonClick?: (label: string) => void;

  /** Style overrides */
  buttonsBoxStyle?:  React.CSSProperties;
  buttonsStyle?:  React.CSSProperties;
}

const GroupOfButtons: React.FC<GroupOfButtonsProps> = ({
  boxArray,
  direction = "row",
  align = "center",
  disabled = false,
  onButtonClick,
  buttonsBoxStyle,
  buttonsStyle,
}) => {
  return (
    <Box
      sx={{
        backgroundColor: "#0066b2",
        padding: "30px",
        borderRadius: "8px",
        display: "flex",
        justifyContent: align,
        flexDirection: direction,
        flexWrap: "wrap",
        gap: "20px",
        ...buttonsBoxStyle,
      }}
    >
      {boxArray.map((item, index) => (
        <Button
          key={`${item}-${index}`}
          label={item}
          disabled={disabled}
          onClick={() => onButtonClick?.(item)}
          buttonStyle={{
            backgroundColor: "#ffffff",
            color: "#000000",
            hoverBg: "#720e9e",
            hoverColor: "#ffffff",
            padding: "16px 30px",
            borderRadius: "30px",
            fontSize: "16px",
            fontWeight: "500",
            ...buttonsStyle,
          }}
        />
      ))}
    </Box>
  );
};

export default GroupOfButtons;
