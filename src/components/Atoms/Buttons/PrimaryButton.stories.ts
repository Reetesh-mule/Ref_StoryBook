
import PrimaryButton from "./PrimaryButton";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof PrimaryButton> = {
  title: "Atoms/PrimaryButton",
  component: PrimaryButton,

  args: {
    children: "REQUEST DEMO",
    variantType: "primary",
    sizeVariant: "medium",
    margin: "0px",
    padding: "",
  },

  argTypes: {
    variantType: {
      control: "select",
      options: ["primary", "secondaryRed", "secondaryGreen", "secondaryYellow"],
    },
    sizeVariant: {
      control: "select",
      options: ["small", "medium", "large"],
    },
    margin: { control: "text" },
    padding: { control: "text" },
  },
};

export default meta;

export const Default: StoryObj<typeof PrimaryButton> = {};
