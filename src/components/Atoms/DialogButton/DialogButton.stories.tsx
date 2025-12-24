import type { Meta, StoryObj } from "@storybook/react";
import DialogButton from "./DialogButton";

const meta: Meta<typeof DialogButton> = {
  title: "Atoms/DialogButton",
  component: DialogButton,
  args: {
    children: "Click Me",
  },
};

export default meta;
type Story = StoryObj<typeof DialogButton>;

export const Default: Story = {};

export const WithAction: Story = {
  args: {
    children: "With Action",
    onClick: () => alert("Button clicked!"),
  },
};
