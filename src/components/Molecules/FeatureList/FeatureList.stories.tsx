import type { Meta, StoryObj } from "@storybook/react";
import FeatureList from "./FeatureList";
const meta: Meta<typeof FeatureList> = {
  title: "Molecules/FeatureList",
  component: FeatureList,
  tags: ["autodocs"],
  argTypes: {
    gap: {
      control: { type: "number" },
      description: "Spacing between feature items",
    },
    iconVariant: {
      control: { type: "select" },
      options: ["success", "info", "warning", "error"],
      description: "Default icon variant",
    },
    iconSize: {
      control: { type: "number" },
      description: "Default icon size",
    },
    textColor: {
      control: "color",
      description: "Default text color",
    },
    textVariant: {
      control: { type: "select" },
      options: ["body1", "body2", "subtitle1", "subtitle2"],
      description: "Default typography variant",
    },
  },
};
export default meta;
type Story = StoryObj<typeof FeatureList>;
export const Default: Story = {
  args: {
    items: [
      { label: "An employee database that scales" },
      { label: "Efficient employee case management" },
      { label: "Smart HR Workflow" },
      { label: "Insightful analytics" },
    ],
  },
};
export const GlobalMutedText: Story = {
  args: {
    textColor: "text.secondary",
    items: [
      { label: "Scalable employee records" },
      { label: "Centralized case tracking" },
      { label: "Workflow automation" },
    ],
  },
};
export const PerItemOverrides: Story = {
  args: {
    items: [
      { label: "Success feature", iconVariant: "success" },
      { label: "Warning feature", iconVariant: "warning" },
      { label: "Error feature", iconVariant: "error" },
    ],
  },
};
export const CustomSpacing: Story = {
  args: {
    gap: 3,
    items: [
      { label: "Loose spacing" },
      { label: "Better readability" },
    ],
  },
};
