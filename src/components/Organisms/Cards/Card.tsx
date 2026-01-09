
import { Box } from "@mui/material";
import Heading from "../../Atoms/Heading/Heading";
import Paragraph from "../../Atoms/Paragraph/Paragraph";
import Image from "../../Atoms/Images/Image";
import Link from "../../Atoms/Link/Link";
import CheckPoint from "../../Molecules/CheckPoint/CheckPoint"; 
import type { AttendanceSectionProps } from "./Crad.types";

const Card = ({
  title,
  titleSx,
  descriptionSx,
  description,
  features,
  imageSrc,
  imageAlt,
  linkSx,     
  mediaPosition = "right",

  showCTA = true,
  learnMoreLabel = "Learn More",
  learnMoreHref = "#",

  backgroundColor = "#ffffff",
  padding = "64px",
  gap = 6,
  align = "flex-start",
  textAlign = "left",

  sx,
}: AttendanceSectionProps) => {
  const isImageLeft = mediaPosition === "left";

  return (
    <Box width="100%" sx={{ backgroundColor, ...sx }}>
      <Box
        display="flex"
        flexDirection={{
          xs: "column",
          md: isImageLeft ? "row-reverse" : "row",
        }}
        alignItems="center"
        justifyContent="space-between"
        gap={gap}
        padding={padding}
      >
        <Box flex={1} textAlign={{ xs: "center", md: textAlign }}>
          <Heading
            label={title}
            variant="h3"
            sx={{ fontWeight: 700, color: "#004687", mb: 3, ...titleSx }}
          />

          <Paragraph
            label={description}
            sx={{
              fontSize: "1.1rem",
              lineHeight: 1.6,
              color: "#555",
              mb: 3,
              ...descriptionSx
            }}
          />

          {features && (
            <Box
              display="flex"
              flexDirection="column"
              gap={1.5}
              alignItems={align}
            >
              {features.map((item, index) => (
                <CheckPoint
                  key={index}
                  label={item.label}
                  iconName="Check"
                />
              ))}
            </Box>
          )}

          {showCTA && (
            <Box mt={3}>
            <Link
  label={learnMoreLabel}
  href={learnMoreHref}
  fontSize="1.1rem"
  fontWeight="500"
  linkSx={linkSx}
/>

            </Box>
          )}
        </Box>


        <Box flex={1} display="flex" justifyContent="center">
          <Image
            src={imageSrc}
            alt={imageAlt}
            maxWidth="100%"
            borderRadius="12px"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default Card;
