import { Box } from "@mui/material";
import Heading from "../../Atoms/Heading/Heading";
import Paragraph from "../../Atoms/Paragraph/Paragraph";
import Image from "../../Atoms/Images/Image";
import Link from "../../Atoms/Link/Link";
// import FeatureList from "../../Molecules/FeatureList/FeatureList";
import type { SectionBlockProps } from "./PerformanceMangmentypes";

const SectionBlock = ({
  title,
  description,
  features,
  imageSrc,
  imageAlt,
  learnMoreLabel = "Learn More",
  learnMoreHref = "#",
}: SectionBlockProps) => {
  return (
    <Box width="100%">
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "60px",
          gap: "40px",

          "@media (max-width: 900px)": {
            flexDirection: "column",
            padding: "40px",
            textAlign: "center",
          },
        }}
      >
        <Box
          sx={{
            flex: 1,
            padding: "20px",

            "@media (max-width: 900px)": {
              padding: 0,
            },
          }}
        >
          <Heading
            label={title}
            variant="h3"
            sx={{
              fontWeight: 700,
              color: "#004687",
              marginBottom: "24px",
            }}
          />

          <Paragraph
            label={description}
            sx={{
              fontSize: "1.2rem",
              lineHeight: 1.6,
              color: "#555",
              marginBottom: "24px",

              "@media (max-width: 600px)": {
                fontSize: "1rem",
              },
            }}
          />

          {/* <FeatureList
            items={features}
            gap={1.5}
            iconVariant="success"
            textVariant="body1"
          /> */}

          <Box mt={3}>
            <Link
              label={learnMoreLabel}
              href={learnMoreHref}
              fontSize="1.2rem"
              fontWeight="500"
            />
          </Box>
        </Box>
        <Box
          sx={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",

            "@media (max-width: 900px)": {
              marginTop: "20px",
            },
          }}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            maxWidth="100%"
            borderRadius="10px"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default SectionBlock;
