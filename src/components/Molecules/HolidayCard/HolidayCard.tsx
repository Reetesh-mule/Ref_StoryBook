// src/components/molecules/HolidayCard/HolidayCard.tsx
import { Box } from "@mui/material";
import HolidayTitle from "../../Atoms/HolidayTitle/HolidayTitle";
import HolidayMeta from "../../Atoms/HolidayMeta/HolidayMeta";

interface HolidayCardProps {
  holidayName: string;
  date: string;
  day: string;
}

function HolidayCard({ holidayName, date, day }: HolidayCardProps) {

  return (
    <Box
      sx={{
        padding: 2,
        display: "flex",
        flexDirection: "column",
        margin: 2,
        boxShadow: "0px 4px 10px rgba(173, 216, 230, 0.6)",
        color: "#000000DE",
        borderRadius: "20px",
        border: "0.5px solid #000000DE",
      }}
    >
      <HolidayTitle text={holidayName} />

      <HolidayMeta
        day={day}
        holidayWord={"Date"}
        date={date}
      />
    </Box>
  );
}

export default HolidayCard;
