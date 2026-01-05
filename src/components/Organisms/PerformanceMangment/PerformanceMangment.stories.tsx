import type { Meta, StoryObj } from "@storybook/react";
import SectionBlock from "./PerformanceMangment";
import PerformanceImage from "../../../assets/Performance.png";

const meta: Meta<typeof SectionBlock> = {
  title: "Organisms/Performance Managment",
  component: SectionBlock,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof SectionBlock>;

export const Default: Story = {
  args: {
    title: "Performance Management At Its best",
    description:
      "Enrich the talent that nurtures your bussiness. Get Insight on how each team is performing every individual skills and and potential, and the way you can improve organizational performance.",
    imageSrc: PerformanceImage,
    imageAlt: "Performance Dashboard",
    learnMoreLabel: "Learn More",
    learnMoreHref: "#",
    features: [
      { label: "Flexible goal setting and KRA mapping" },
      { label: "Continues reviwe and performance appraisal" },
      { label: "360-degree feedback" },
      { label: "Analytics to identify performance gaps" },
    ],
  },
};
