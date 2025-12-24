// src/components/atoms/HolidayMeta/HolidayMeta.tsx
import React from "react";

interface HolidayMetaProps {
  day: string;
  holidayWord: string;
  date: string;
}

const HolidayMeta: React.FC<HolidayMetaProps> = ({ day, holidayWord, date }) => {
  return (
    <span style={{ fontSize: "15px" }}>
      <p style={{ display: "inline" }}>{day} | </p>
      <p style={{ display: "inline" }}>
        {holidayWord}- {date}
      </p>
    </span>
  );
};

export default HolidayMeta;
