import React from "react";

export interface HolidayTitleProps {
  text: string;
}

const HolidayTitle: React.FC<HolidayTitleProps> = ({ text }) => {
  return (
    <h4 style={{ fontWeight: "600", fontSize: "18px", margin: 0 }}>
      {text}
    </h4>
  );
};

export default HolidayTitle;
