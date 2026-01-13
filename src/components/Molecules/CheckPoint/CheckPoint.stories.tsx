import type { Meta, StoryObj } from "@storybook/react";
import CheckPoint from "./CheckPoint";
const meta: Meta<typeof CheckPoint> = {
  title: "Molecules/CheckPoint",
  component: CheckPoint,
  tags: ["autodocs"],
  argTypes: {
    iconVariant: {
      control: "select",
      options: ["success", "error", "warning", "info", "primary"],
    },
    fontWeight: {
      control: "select",
      options: [300, 400, 500, 600, 700],
    },
    textColor: {
      control: "color", 
    },
    iconColor: {
      control: "color", 
    },
    gap: {
      control: { type: "number", min: 0, max: 10, step: 0.5 },
    },
    style: {
      control: "object", 
    },
    customIcon: {
      table: { disable: true }, 
    },
  },
};

export default meta;
type Story = StoryObj<typeof CheckPoint>;

export const Default: Story = {
  args: {
    label: "An employee database that scales",
  },
};

export const CustomColors: Story = {
  args: {
    label: "Custom text & icon colors",
    textColor: "#4f46e5",
    iconColor: "#f59e0b",
  },
};

export const CustomGap: Story = {
  args: {
    label: "Spacing between icon and text",
    gap: 2,
  },
};

export const CustomStyle: Story = {
  args: {
    label: "Custom wrapper style",
    style: { backgroundColor: "#f3f4f6", padding: 8, borderRadius: 4 },
  },
};
