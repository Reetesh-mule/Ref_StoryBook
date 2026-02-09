import type { Meta, StoryObj } from "@storybook/react-vite";
import TextInput from "./TextInput";
const meta: Meta<typeof TextInput> = {
  title: "Atoms/TextInput",
  component: TextInput,
  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "search", "tel"],
    },
  },
  tags : ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof TextInput>;
export const Text: Story = {
  args: {
    label: "Name",
    name: "name",
    type: "text",
    style : {
      color: "blue",
    } 
  },
};
export const Email: Story = {
  args: {
    label: "Email",
    name: "email",
    type: "email",
  },
};
export const Password: Story = {
  args: {
    label: "Password",
    name: "password",
    type: "password",
  },
};
export const Number: Story = {
  args: {
    label: "Age",
    name: "age",
    type: "number",
  },
};

export const ErrorState: Story = {
  args: {
    label: "Email",
    name: "email",
    type: "email",
    error: true,
    helperText: "Invalid email address",
  },
};

export const dateType: Story = {
  args: {
    label: "Email",
    name: "email",
    type: "date",
    helperText: "Invalid email address",
  },
};
