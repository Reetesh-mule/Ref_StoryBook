import type { Meta, StoryObj } from "@storybook/react";
import Button from "./Button";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Button>;


export const Primary: Story = {
  args: {
    label: "Primary Button",
  },
};

export const Playground: Story = {
  args: {
    label: "Edit Me",
    sx: {
      fontSize: "16px",
      fontWeight: 600,
      borderRadius: "8px",
      px: 4,
      py: 1.5,
    },
  },
};