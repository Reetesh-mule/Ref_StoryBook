import React from "react";
import { Box } from "@mui/material";
import Paragraph from "../../Atoms/Paragraph/Paragraph";

export interface HolidayMetaProps {
  /* Content */
  day: string;
  holidayWord: string;
  date: string;

  /* Styling */
  containerSx?: object;
  daySx?: object;
  metaSx?: object;
}

const HolidayMeta: React.FC<HolidayMetaProps> = ({
  day,
  holidayWord,
  date,
  containerSx,
  daySx,
  metaSx,
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: "4px",
        alignItems: "center",
        ...containerSx,
      }}
    >
      <Paragraph
        label={`${day} |`}
        sx={{
          fontSize: "15px",
          fontWeight: 500,
          ...daySx,
        }}
      />

      <Paragraph
        label={`${holidayWord} - ${date}`}
        sx={{
          fontSize: "15px",
          color: "text.secondary",
          ...metaSx,
        }}
      />
    </Box>
  );
};

export default HolidayMeta;
