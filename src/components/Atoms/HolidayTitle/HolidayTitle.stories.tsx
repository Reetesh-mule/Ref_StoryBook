// src/components/atoms/HolidayTitle/HolidayTitle.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import HolidayTitle from "./HolidayTitle";

const meta: Meta<typeof HolidayTitle> = {
  title: "Atoms/HolidayTitle",
  component: HolidayTitle,
  tags: ["autodocs"],
  
};

export default meta;
type Story = StoryObj<typeof HolidayTitle>;

export const Default: Story = {
args: {
    text: "Republic Day",
  },
};
