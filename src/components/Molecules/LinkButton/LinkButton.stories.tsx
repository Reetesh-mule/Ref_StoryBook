import type { Meta, StoryObj } from "@storybook/react";
import LinkButton from "./LinkButton";

const meta: Meta<typeof LinkButton> = {
  title: "Molecules/LinkButton",
  component: LinkButton,
  tags: ["autodocs"],

  args: {
    href: "https://example.com/sample.pdf",
    label: "Download",
    color: "primary",
    disabled: false,
  },

  argTypes: {
    href: { control: "text" },
    label: { control: "text" },
    disabled: { control: "boolean" },

    target: {
      control: "radio",
      options: ["_self", "_blank"],
    },

    color: {
      control: "radio",
      options: ["primary", "secondary", "danger"],
    },

    customColor: {
      control: "color",
      description: "Override background color",
    },

    customHoverColor: {
      control: "color",
      description: "Override hover color",
    },

    wrapperStyle: { control: "object" },
    linkStyle: { control: "object" },

    buttonStyle: {
      fontSize: { control: "text" },
      fontWeight: { control: "number" },
      px: { control: "number" },
      py: { control: "number" },
      borderRadius: { control: "text" },
      width: { control: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof LinkButton>;

export const Playground: Story = {};

export const Secondary: Story = {
  args: {
    color: "secondary",
  },
};

export const Danger: Story = {
  args: {
    color: "danger",
  },
};

export const CustomColor: Story = {
  args: {
    customColor: "#1abc9c",
    customHoverColor: "#148f77",
  },
};

export const FullWidth: Story = {
  args: {
    buttonStyle: {
      width: "100%",
    },
    wrapperStyle: {
      width: "100%",
    },
  },
};