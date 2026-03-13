import type { Meta, StoryObj } from "@storybook/react";
import Checkbox from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Atoms/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  args: {
    label: "Accept terms",
    name : "terms",
    checkboxStyle : {
      "colour": "red",
      "fontsize": "16px"
    },
    checked : false,
    disabled : false,
    required : true,
  },
};

export const Checked: Story = {
  args: {
    label: "Checked",
    checked: true,
    checkboxStyle : { },
    disabled : false,
    required : true
  },
};
