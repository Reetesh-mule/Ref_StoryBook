import type { Meta, StoryObj } from "@storybook/react";
import Button from "./Button";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Button>;


export const Primary: Story = {
  args: {
    label: "Primary Button",
    buttonStyle : {
      fontSize: "16px",
      fontWeight: 500,
      borderRadius: "8px",
      color : "white",
      backgroundColor : "blue", 
    }
  },
};

export const Playground: Story = {
  args: {
    label: "Edit Me ",
    buttonStyle: {
      "fontSize": "16px",
      "borderRadius": "8px",
      "px": 4,
      "py": 1.5,
      " fontWeight":600,
    },
  },
};