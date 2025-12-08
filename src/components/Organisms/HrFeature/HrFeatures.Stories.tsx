import type { Meta, StoryObj } from "@storybook/react";
import HrFeatures from "./HrFeatures";

const meta: Meta<typeof HrFeatures> = {
  title: "Organisms/HrFeatures",
  component: HrFeatures,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof HrFeatures>;

export const Default: Story = {};

export const WithoutImage: Story = {
  args: { showImage: false },
};

export const CustomFeatures: Story = {
  args: {
    title : "",
    features: [],
  },
};

export const WithCustomBackground: Story = {
  args: {
    backgroundColor: "#f2e3ff",
  },
};

