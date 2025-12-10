import type React from "react";
import HrFeatures from "../Organisms/HrFeature/HrFeatures";

export interface HrPageProps {
  text?: string[];
}

const HrPage: React.FC<HrPageProps> = () => {
  return (
    <>
        <HrFeatures />
    </>
  );
};

export default HrPage;
