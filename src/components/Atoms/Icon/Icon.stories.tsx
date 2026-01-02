import type { Meta, StoryObj } from "@storybook/react";
import { FaCheck, FaTimes, FaUser } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

import Icon from "./Icon";

const meta: Meta<typeof Icon> = {
  title: "Atoms/Icon",
  component: Icon,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "number" },
    color: { control: "color" },
    backgroundColor: { control: "color" },
    shape: {
      control: "radio",
      options: ["none", "circle", "square"],
    },
    variant: {
      control: "radio",
      options: ["success", "error", "info", "warning"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Icon>;

export const Success: Story = {
  args: {
    icon: <FaCheck />,
    variant: "success",
    ariaLabel: "Success",
  },
};

export const Error: Story = {
  args: {
    icon: <FaTimes />,
    variant: "error",
    ariaLabel: "Error",
  },
};

export const User: Story = {
  args: {
    icon: <FaUser />,
    color: "#1976d2",
    ariaLabel: "User",
  },
};

export const Delete: Story = {
  args: {
    icon: <MdDelete />,
    variant: "error",
    shape: "circle",
    ariaLabel: "Delete",
  },
};
