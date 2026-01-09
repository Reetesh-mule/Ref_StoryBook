// import { Box } from "@mui/material";
// import Heading from "../../Atoms/Heading/Heading";
// import Paragraph from "../../Atoms/Paragraph/Paragraph";
// import Image from "../../Atoms/Images/Image";
// import Link from "../../Atoms/Link/Link";
// import FeatureList from "../../Molecules/FeatureList/FeatureList";
// import type { SectionBlockProps } from "./Attendancetypes";

// const SectionBlock = ({
//   title,
//   description,
//   features,
//   imageSrc,
//   imageAlt,
//   learnMoreLabel = "Learn More",
//   learnMoreHref = "#",
// }: SectionBlockProps) => {
//   return (
//     <Box width="100%">
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           padding: "60px",
//           gap: "40px",

//           "@media (max-width: 900px)": {
//             flexDirection: "column",
//             padding: "40px",
//             textAlign: "center",
//           },
//         }}
//       >
//         <Box
//           sx={{
//             flex: 1,
//             padding: "20px",

//             "@media (max-width: 900px)": {
//               padding: 0,
//             },
//           }}
//         >
//           <Heading
//             label={title}
//             variant="h3"
//             sx={{
//               fontWeight: 700,
//               color: "#004687",
//               marginBottom: "24px",
//             }}
//           />

//           <Paragraph
//             label={description}
//             sx={{
//               fontSize: "1.2rem",
//               lineHeight: 1.6,
//               color: "#555",
//               marginBottom: "24px",

//               "@media (max-width: 600px)": {
//                 fontSize: "1rem",
//               },
//             }}
//           />

//           <FeatureList
//             items={features}
//             gap={1.5}
//             iconVariant="success"
//             textVariant="body1"
//           />

//           <Box mt={3}>
//             <Link
//               label={learnMoreLabel}
//               href={learnMoreHref}
//               fontSize="1.2rem"
//               fontWeight="500"
//             />
//           </Box>
//         </Box>
//         <Box
//           sx={{
//             flex: 1,
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",

//             "@media (max-width: 900px)": {
//               marginTop: "20px",
//             },
//           }}
//         >
//           <Image
//             src={imageSrc}
//             alt={imageAlt}
//             maxWidth="100%"
//             borderRadius="10px"
//           />
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default SectionBlock;
import { Box } from "@mui/material";
import Heading from "../../Atoms/Heading/Heading";
import Paragraph from "../../Atoms/Paragraph/Paragraph";
import Image from "../../Atoms/Images/Image";
import Link from "../../Atoms/Link/Link";
import CheckPoint from "../../Molecules/CheckPoint/CheckPoint"; // ✅ NEW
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
        {/* Content */}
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

          {/* ✅ CheckPoint list (ONLY CHANGE) */}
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

        {/* Image */}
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
