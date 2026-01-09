
import type { Meta, StoryObj } from "@storybook/react";
import Card from "./Card";
import CoreHRImage from "../../../assets/attendancebanner.png";

const meta: Meta<typeof Card> = {
  title: "Organisms/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    mediaPosition: {
      control: "radio",
      options: ["left", "right"],
    },
    backgroundColor: {
      control: "color",
    },
    showCTA: {
      control: "boolean",
    },
    padding: {
      control: "text",
    },

    titleSx: {
      control: "object",
      description: "Custom styles for Heading",
    },
    descriptionSx: {
      control: "object",
      description: "Custom styles for Description",
    },
    linkSx: {
      control: "object",
      description: "Custom styles for Link typography",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: "Optimize Your Time and Card",
    description:
      "Spend less time tracking time and days off. Zoho People time and Card system lets you focus on employee productivity while accurately tracking work hours and providing error-free reporting.",
    imageSrc: CoreHRImage,
    imageAlt: "HR Dashboard",

    mediaPosition: "right",
    showCTA: true,
    learnMoreLabel: "Learn More",
    learnMoreHref: "#",

    features: [
      { label: "Track Card with ease" },
      { label: "Schedule shifts effortlessly" },
      { label: "Track Days off efficiently" },
      { label: "Convert Time to Timesheets" },
    ],
    titleSx: {
      color: "#004687",
      fontWeight: 700,
    },
    descriptionSx: {
      color: "#555",
    },
    linkSx: {
      fontWeight: 700,
      color: "#004687",
    },
  },
};
