import type { Meta, StoryObj } from "@storybook/react";
import Button from "./Box";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
};
export default meta;

export const Default: StoryObj<typeof Button> = {
  args: {
    label: "Button",
  },
};

