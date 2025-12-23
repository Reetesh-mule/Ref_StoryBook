// src/components/molecules/HolidayCard/HolidayCard.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import HolidayCard from "./HolidayCard";

const meta: Meta<typeof HolidayCard> = {
  title: "Molecules/HolidayCard",
  component: HolidayCard,
  tags: ["autodocs"],
  
};

export default meta;
type Story = StoryObj<typeof HolidayCard>;

export const Default: Story = {
    args: {
    holidayName: "Republic Day",
    day: "Monday",
    date: "26 January 2025",
  },
};
