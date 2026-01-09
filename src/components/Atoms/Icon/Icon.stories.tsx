
import type { Meta, StoryObj } from "@storybook/react";
import Icon from "./Icon";
import { ICON_MAP } from "./Icons.icon";

const meta: Meta<typeof Icon> = {
  title: "Atoms/Icon",
  component: Icon,
  tags: ["autodocs"],
  argTypes: {
    iconName: {
      control: "select",
      options: Object.keys(ICON_MAP),
    },
    size: { control: "number" },
    color: { control: "color" },
    backgroundColor: { control: "color" },
    shape: {
      control: "radio",
      options: ["none", "circle", "square"],
    },
  },
};

export default meta;

type Story = StoryObj<typeof Icon>;

export const Playground: Story = {
  args: {
    iconName: "Check",
    size: 24,
    shape: "none",
    ariaLabel: "Icon",
  },
};
