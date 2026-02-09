import type { Meta, StoryObj } from "@storybook/react-vite";
import SelectOption from "./SelectOption";

const meta: Meta<typeof SelectOption> = {
  title: "Molecules/SelectOption",
  component: SelectOption,
  tags: ["autodocs"],
  argTypes: {
    onChange: { action: "changed" },
  },
};

export default meta;
type Story = StoryObj<typeof SelectOption>;

export const Default: Story = {
  args: {
    label: "Department",
    noValue: "Select Department",
    selectItem: [
      {label :"HR", value : "hr"},
      {label : "Engineering", value : "engineering"},
      {label:"Marketing", value : "marketing"}
    ],

    labelStyleSx : {},
    selectStyle : {},
    menuItemStyle : {}
  },
};

export const WithoutLabel: Story = {
  args: {
    noValue: "Select Department",
    selectItem: [
      {label :"HR", value : "hr"},
      {label : "Engineering", value : "engineering"},
      {label:"Marketing", value : "marketing"}
    ],

    labelStyleSx : {},
    selectStyle : {},
    menuItemStyle : {}
  },
};

