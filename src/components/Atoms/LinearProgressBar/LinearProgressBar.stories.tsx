import type { Meta, StoryObj } from "@storybook/react";
import LinearProgressBar from "./LinearProgressBar";

const meta: Meta<typeof LinearProgressBar> = {
  title: "Atoms/LinearProgressBar",
  component: LinearProgressBar,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "radio",
      options: ["determinate", "indeterminate"],
    },
    color: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "success",
        "error",
        "info",
        "warning",
        "inherit",
      ],
    },
    value: {
      control: { type: "range", min: 0, max: 100 },
    },
    height: {
      control: { type: "number", min: 2, max: 20 },
    },
    multiple: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof LinearProgressBar>;

export const Default: Story={
    args :{

    }
}