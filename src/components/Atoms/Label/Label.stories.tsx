import type { Meta, StoryObj } from "@storybook/react-vite";
import Label from "./Label";

const meta: Meta<typeof Label> = {
  title: "Atoms/Label",
  component: Label,
  tags: ["autodocs"],
  argTypes: {
    required: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export default meta;

type Story = StoryObj<typeof Label>;

export const Default: Story = {
  args: {
    text: "First Name",
    labelStyle : {}
  },
};

export const Required: Story = {
  args: {
    text: "Email",
    required: true,
  },
};

export const Disabled: Story = {
  args: {
    text: "Username",
    disabled: true,
  },
};

