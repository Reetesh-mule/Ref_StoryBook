// src/components/atoms/HolidayMeta/HolidayMeta.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import HolidayMeta from "./HolidayMeta";

const meta: Meta<typeof HolidayMeta> = {
  title: "Atoms/HolidayMeta",
  component: HolidayMeta,
  tags: ["autodocs"],
  args: {
    day: "Monday",
    holidayWord: "Holiday",
    date: "26 January 2025",
  },
};

export default meta;
type Story = StoryObj<typeof HolidayMeta>;

export const Default: Story = {};
