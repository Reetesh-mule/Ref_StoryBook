// import type { Meta, StoryObj } from '@storybook/react';
// import Link from './Link';

// const meta: Meta<typeof Link> = {
//   title: 'Atoms/Link',
//   component: Link,
//   tags: ['autodocs'],
// };

// export default meta;
// type Story = StoryObj<typeof Link>;

// export const Default: Story = {
//   args: {
//     label: 'Learn More',
//     href: '#',
//   },
// };
import type { Meta, StoryObj } from "@storybook/react";
import Link from "./Link";

const meta: Meta<typeof Link> = {
  title: "Atoms/Link",
  component: Link,
  tags: ["autodocs"],

  args: {
    label: "Learn More",
    href: "#",
    target: "_self",
    disabled: false,
    underline: false,
    color: "#004687",
    hoverColor: "#002d5b",
    fontSize: "1rem",
    fontWeight: "400",
    margin: "0",
  },

  argTypes: {
    target: {
      control: "radio",
      options: ["_self", "_blank"],
    },
    disabled: { control: "boolean" },
    underline: { control: "boolean" },

    color: { control: "color" },
    hoverColor: { control: "color" },

    fontSize: { control: "text" },
    fontWeight: { control: "text" },
    margin: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Link>;

export const Default: Story = {};

export const ExternalLink: Story = {
  args: {
    target: "_blank",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const LargeText: Story = {
  args: {
    fontSize: "1.25rem",
    fontWeight: "600",
  },
};
