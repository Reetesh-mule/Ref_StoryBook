import type { Meta, StoryObj } from "@storybook/react";
import Loader from "./Loader";

const meta: Meta<typeof Loader> = {
  title: "Molecules/Loader",
  component: Loader,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "spinner",
        "progressBar",
        "conicSpinner",
        "maskedSpinner",
        "dots",
        "segmentedSpinner",
      ],
    },
    size: { control: { type: "number", min: 20, max: 150 } },
    color: { control: "color" },
    message: { control: "text" },
    showMessage: { control: "boolean" },
    centered: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Loader>;

export const Default: Story = {};

export const ProgressBar: Story = {
  args: { variant: "progressBar" },
};

export const ConicSpinner: Story = {
  args: { variant: "conicSpinner", color: "#f03355" },
};

export const MaskedSpinner: Story = {
  args: { variant: "maskedSpinner", color: "#25b09b" },
};

export const DotsLoader: Story = {
  args: { variant: "dots", color: "#000" },
};

export const SegmentedSpinner: Story = {
  args: { variant: "segmentedSpinner", color: "#514b82" },
};
