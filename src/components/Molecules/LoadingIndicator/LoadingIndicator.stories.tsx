import type { Meta, StoryObj } from "@storybook/react";
import LoadingIndicator from "./LoadingIndicator";

const meta: Meta<typeof LoadingIndicator> = {
  title: "Molecules/LoadingIndicator",
  component: LoadingIndicator,
  tags: ["autodocs"],
  argTypes: {
    size: { control: { type: "number", min: 20, max: 150 } },
    color: { control: "color" },
    message: { control: "text" },
    showMessage: { control: "boolean" },
    centered: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof LoadingIndicator>;

export const Default: Story = {};

export const WithoutText: Story = {
  args: {
    showMessage: false,
  },
};

export const Large: Story = {
  args: {
    size: 120,
  },
};
