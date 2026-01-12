import type { Meta, StoryObj } from "@storybook/react";
import Icon from "./Icon";
import { MUI_ICON_MAP } from "./mui-icons.map";

const meta: Meta<typeof Icon> = {
  title: "Atoms/Icon",
  component: Icon,
  tags: ["autodocs"],
  argTypes: {
    iconName: {
      control: "select",
      options: Object.keys(MUI_ICON_MAP),
    },
    src: {
      control: "text",
      description: "External icon/image URL",
    },
    size: { control: "number" },
    color: { control: "color" },
    backgroundColor: { control: "color" },
    shape: {
      control: "select",
      options: ["none", "circle", "square"],
    },
    clickable: { control: "boolean" },
    disabled: { control: "boolean" },
    style: {
      control: "object",
      description: "Custom CSS styles (JSON)",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Icon>;

export const MuiIcon: Story = {
  args: {
    iconName: "Person",
    size: 40,
    color: "#1976d2",
    shape: "circle",
    style: {
      boxShadow: "0 0 10px rgba(0,0,0,0.3)",
    },
  },
};

export const ImageIcon: Story = {
  args: {
    src: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png",
    size: 48,
    shape: "circle",
    backgroundColor: "#fff",
  },
};
