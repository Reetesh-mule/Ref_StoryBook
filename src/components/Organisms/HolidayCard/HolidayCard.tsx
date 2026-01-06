import { Box } from "@mui/material";
import Heading from "../../Atoms/Heading/Heading";
import HolidayMeta from "../../Molecules/HolidayMeta/HolidayMeta";

export interface HolidayCardProps {
  /* Content */
  title: string;
  day: string;
  date: string;

  /* Styling */
  containerSx?: object;
  titleSx?: object;
  metaContainerSx?: object;
}

const HolidayCard: React.FC<HolidayCardProps> = ({
  title,
  day,
  date,
  containerSx,
  titleSx,
  metaContainerSx,
}) => {
  return (
    <Box
      sx={{
        p: 2,
        display: "flex",
        flexDirection: "column",
        gap: 1,
        borderRadius: 3,
        border: "1px solid rgba(0,0,0,0.12)",
        boxShadow: "0px 4px 10px rgba(173, 216, 230, 0.6)",
        backgroundColor: "#fff",
        ...containerSx,
      }}
    >
      {/* Title */}
      <Heading
        label={title}
        variant="h6"
        sx={{
          fontWeight: 600,
          ...titleSx,
        }}
      />

      {/* Meta */}
      <Box sx={{ ...metaContainerSx }}>
        <HolidayMeta
          day={day}
          holidayWord="Date"
          date={date}
        />
      </Box>
    </Box>
  );
};

export default HolidayCard;
