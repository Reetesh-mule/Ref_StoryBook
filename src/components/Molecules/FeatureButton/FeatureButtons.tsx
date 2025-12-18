import React from "react";
import Box from "../../Atoms/Box/Box";

export interface FeatureItemProps {
  boxArray: string[];
}

const FeatureButtons: React.FC<FeatureItemProps> = ({ boxArray} :{ boxArray : string []} ) => {
  return (
    <div
        style={{
          backgroundColor: "#0066b2",
          padding: "30px ",
          borderRadius: "8px",
          display: "flex",
          justifyContent : "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {boxArray.map((item) => (
          <Box
            key={item}
            label={item}
            // Passing all props dynamically
            backgroundColor="#ffffff"
            color="#000000"
            hoverBg="#720e9e"
            hoverColor="#ffffff"
            padding="16px 30px"
            borderRadius="30px"
            fontSize="16px"
            fontWeight="500"
          />
        ))}
      </div>
  );
};

export default FeatureButtons;


