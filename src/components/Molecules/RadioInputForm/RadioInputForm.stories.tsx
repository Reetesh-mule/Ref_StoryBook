import type { Meta, StoryObj } from "@storybook/react";
import RadioInputForm from "./RadioInputForm";

const meta: Meta<typeof RadioInputForm> = {
  title: "Molecules/RadioInputForm",
  component: RadioInputForm,
  tags: ["autodocs"],
  argTypes: {
    onChange: { action: "changed" },
  },
};

export default meta;
type Story = StoryObj<typeof RadioInputForm>;

const options = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Other", value: "other" },
];

export const Default: Story = {
  args: {
    label: "Gender",
    name: "gender",
    value: "male",
    options,
  },
};

export const Required: Story = {
  args: {
    label: "Gender",
    name: "gender",
    value: "",
    required: true,
    options,
    helperText: "Please select a gender",
  },
};

export const ErrorState: Story = {
  args: {
    label: "Gender",
    name: "gender",
    value: "",
    error: true,
    options,
    helperText: "This field is required",
  },
};

export const Disabled: Story = {
  args: {
    label: "Gender",
    name: "gender",
    value: "female",
    disabled: true,
    options,
  },
};

export const CustomStyles: Story = {
  args: {
    label: "Gender",
    name: "gender",
    value: "other",
    options,
    labelStyleSx: {
      color: "#1976d2",
    },
    radioGroupStyle: {
      gap: 2,
    },
    radioStyle: {
      color: "#1976d2",
    },
  },
};
