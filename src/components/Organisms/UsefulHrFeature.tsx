// import React from "react";
// import FeatureButtons from "../../Molecules/FeatureButton/FeatureButtons";
// import HrFeaturesImage from "../../Atoms/ImageContainer/HrFeaturesImage";
// import HeadingH1 from "../../Atoms/HeadingH1/HeadingH1";
// import Paragraph from "../../Atoms/Paragraph/Paragraph";
// import Link from "../../Atoms/LinkTag/Link";
// import CoreHR from "../../../assets/Core-HR.png";
// import CheckItem from "../../Atoms/CheckItem/CheckItem";
// import Checklist from "../../Molecules/CheckList/CheckList";

// export interface HrFeaturesProps {
//   boxArray?: string[];
//   showImage?: boolean;
//   title?: string;
//   description?: string;
//   features?: string[];
//   backgroundColor?: string;
// }

// const HrFeatures: React.FC<HrFeaturesProps> = ({
//   boxArray = ["FASTEST", "AI AUTOMATION", "QUICK CHAT SUPPORT", "EASY TO USE"],
//   showImage = true,
//   title = "Core HR Simplified",
//   description = "Say goodbye to manual HR tasks and hello to HR automation. Get smarter and more efficient software with features designed to free you from administrative work.",
//   features = [
//     "Employee database that scales",
//     "Efficient case management",
//     "Smart HR workflow",
//     "Insightful analytics",
//   ],
//   backgroundColor = "#ffffff",
// }) => {
//   return (
//     <>
//       <FeatureButtons boxArray={boxArray} />
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           gap: "30px",
//           padding: "40px",
//           backgroundColor,
//         }}
//       >
//         {showImage && (
//           <HrFeaturesImage
//             src={CoreHR}
//             alt="HR"
//             width="40%"
//             height="auto"
//             borderRadius="10px"
//           />
//         )}

//         <div style={{ maxWidth: "550px" }}>
//           <HeadingH1
//             label={title}
//             fontSize="2.5rem"
//             color="#004687"
//             marginBottom="3rem"
//           />
//           <Paragraph
//             paragraph={description}
//             fontSize="1.2rem"
//             color="#555"            
//           />

//           <Checklist items={features} />

//           <Link 
//             src="#"
//             label="Learn More"
//             color="#0a99c4ff"
//             fontWeight="bold"
//             textDecoration="underline"
//           />
//         </div>
//       </div>
//     </>
//   );
// };

// export default HrFeatures;