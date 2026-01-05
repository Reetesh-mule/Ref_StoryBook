import type { Meta, StoryObj } from "@storybook/react";
import SectionBlock from "./Attendance";
import CoreHRImage from "../../../assets/attendancebanner.png";

const meta: Meta<typeof SectionBlock> = {
  title: "Organisms/Attendance",
  component: SectionBlock,
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof SectionBlock>;
export const Default: Story = {
  args: {
    title: "Optimize Your Time and Attendance",
    description:
      "Spend less time tracking time and days off. Zoho People time and attendance system lets you focus on employee productivity while accurately tracking work hours and providing error-free reporting.",
    imageSrc: CoreHRImage,
    imageAlt: "HR Dashboard",
    learnMoreLabel: "Learn More",
    learnMoreHref: "#",
    features: [
      { label: "Track Attendance with ease" },
      { label: "Schedule shifts effortlessly" },
      { label: "Track Days off efficiently" },
      { label: "Convert Time to Timesheets" },
    ],
  },
};
