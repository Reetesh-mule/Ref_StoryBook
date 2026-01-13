import type { Meta, StoryObj } from "@storybook/react";
import RadioGroup from "./RadioGroup";

const meta: Meta<typeof RadioGroup> = {
  title: "Atoms/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {
  args: {
    name: "gender",
    options: [
      { label: "Male", value: "male", optionStyle :{} },
      { label: "Female", value: "female", optionStyle : {} },
    ],
  },
};

export const WithDefaultValue: Story = {
  args: {
    name: "gender",
    value: "male",
    options: [
      { label: "Male", value: "male" },
      { label: "Female", value: "female" },
    ],
    radioStyle : {}, 
    onChange : ()=>{}
  },
};
