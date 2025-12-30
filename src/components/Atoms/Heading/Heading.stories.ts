import type { Meta, StoryObj } from "@storybook/react";
import Heading from "./Heading";

const meta: Meta<typeof Heading> = {
  title: "Atoms/Heading",
  component: Heading,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Heading>;

export const H1: Story = {
  args: { variant: "h1", label: "Heading H1", sx : {} },
};

export const H2: Story = {
  args: { variant: "h2", label: "Heading H2", sx : {} },
};

export const H3: Story = {
  args: { variant: "h3", label: "Heading H3", sx : {color: "black"} },
};

export const H4: Story = {
  args: { variant: "h4", label: "Heading H4", sx : {} },
};

export const H5: Story = {
  args: { variant: "h5", label: "Heading H5", sx : {} },
};

export const H6: Story = {
  args: { variant: "h6", label: "Heading H6", sx : {} },
};
