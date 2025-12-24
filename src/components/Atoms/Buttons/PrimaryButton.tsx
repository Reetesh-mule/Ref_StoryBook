import { Button } from "@mui/material";

type ButtonProps = {
  children: string;
  variantType?: "primary" | "secondaryRed" | "secondaryGreen" | "secondaryYellow";
  sizeVariant?: "small" | "medium" | "large";

  margin?: string;
  padding?: string;
};

const PrimaryButton = ({
  children,
  variantType = "primary",
  sizeVariant = "medium",
  margin,
  padding,
}: ButtonProps) => {
  const colors: any = {
    primary: "#1976D2",
    secondaryRed: "#D9534F",
    secondaryGreen: "#5CB85C",
    secondaryYellow: "#F0AD4E",
  };

  const sizes: any = {
    small: "10px 22px",
    medium: "10px 20px",   
    large: "18px 40px",
  };

  return (
    <Button
      sx={{
        backgroundColor: colors[variantType],
        padding: padding || sizes[sizeVariant],
        margin: margin || "16px 0px",     
        fontSize: "19.47px",               
        borderRadius: "8px",
        color: "#FFFFFF",
        fontFamily: "Roboto, Helvetica, Arial, sans-serif",   
        textTransform: "none",            
        "&:hover": {
          backgroundColor: colors[variantType],
          opacity: 0.9,
        },
      }}
    >
      {children}
    </Button>
  );
};

export default PrimaryButton;
