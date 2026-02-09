import type { Meta, StoryObj } from "@storybook/react-vite";
import InputField from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "Molecules/InputField",
  component: InputField,
  tags: ["autodocs"],
  argTypes: {
    onChange: { action: "changed" },
  },
};

export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    label: "First Name",
    placeholder: "Enter first name",
  },
};

export const Text1: Story = {
  args: {
    inputContainerStyle: {
      margin: "20px 0px",
      display: "flex",
      flexDirection: "column",
      alignItems: "normal",
    },
    name: "linkedIn",
    type: "text",
    label: "LinkedIn URL",
    labelStyleSx: {
      width: "100%",
      display: "block",
      fontWeight: "none",
      margin: "0px",
    },
    inputFieldStyle: {
      width: "900px",
      height: "57px",
      margin: "0px",
    },
  },
};
