import React from "react";
import { Box } from "@mui/material";
import Paragraph from "../../Atoms/Paragraph/Paragraph";
import Button from "../../Atoms/Button/Button";
import type { DialogProps } from "./Dialog.types";

const Dialog: React.FC<DialogProps> = ({
  open,
  title,
  description,
  icon,
  variant = "confirmation",
  actions = [],
  width = 480,
  onClose,

  overlayStyle,
  containerStyle,
  headerStyle,
  bodyStyle,
  footerStyle,
  titleStyle,
  descriptionStyle,
}) => {
  if (!open) return null;

  const getVariantStyles = () => {
    switch (variant) {
      case "delete":
        return { borderTop: "4px solid #d32f2f" };
      case "info":
        return { borderTop: "4px solid #0288d1" };
      default:
        return {};
    }
  };

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1300,
        ...overlayStyle,
      }}
    >
      <Box
        sx={{
          width,
          backgroundColor: "#fff",
          borderRadius: 2,
          overflow: "hidden",
          ...getVariantStyles(),
          ...containerStyle,
        }}
      >
        {/* Header */}
        {(title || onClose) && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: 2,
              py: 1.5,
              borderBottom: "1px solid #e0e0e0",
              ...headerStyle,
            }}
          >
            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
              {icon}
              {title && (
                <Paragraph
                  label={title}
                  sx={{ fontSize: "1.25rem", fontWeight: 500, ...titleStyle }}
                />
              )}
            </Box>
            {onClose && (
              <Box sx={{ cursor: "pointer" }} onClick={onClose}>
                ✕
              </Box>
            )}
          </Box>
        )}

        {/* Body */}
        <Box sx={{ px: 2, py: 2, ...bodyStyle }}>
          {typeof description === "string" ? (
            <Paragraph
              label={description}
              sx={{ fontSize: "1rem", ...descriptionStyle }}
            />
          ) : (
            description
          )}
        </Box>

        {/* Footer */}
        {actions.length > 0 && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 1,
              px: 2,
              py: 1.5,
              borderTop: "1px solid #e0e0e0",
              ...footerStyle,
            }}
          >
            {actions.map((action, index) => (
              <Button
                key={index}
                label={action.label}
                onClick={action.onClick}
                buttonStyle={{
                  backgroundColor:
                    action.variant === "danger"
                      ? "#d32f2f"
                      : action.variant === "secondary"
                      ? "#757575"
                      : "#1976d2",
                  color: "#fff",
                  ...action.buttonStyle,
                }}
              />
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Dialog;
