import type { Meta, StoryObj } from "@storybook/react";
import Paragraph from "./Paragraph";

const meta: Meta<typeof Paragraph> = {
  title: "Atoms/Paragraph",
  component: Paragraph,
  tags : ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof Paragraph>;

export const Body1: Story = {
  args: {
    label: "This is body1 paragraph text",
    variant: "body1",
  },
};

export const Body2: Story = {
  args: {
    label: "This is body2 paragraph text",
    variant: "body2",
    color: "text.secondary",
  },
};

export const CustomStyle: Story = {
  args: {
    label: "Custom styled paragraph",
    variant: "body1",
    paragraphStyle: {
      fontSize: "20px",
      fontWeight: 600,
      lineHeight: 1.6,
      color: "#1976d2",
    },
  },
};