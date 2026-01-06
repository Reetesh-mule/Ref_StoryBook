import type { Meta, StoryObj } from "@storybook/react";
import HolidayMeta from "./HolidayMeta";

const meta: Meta<typeof HolidayMeta> = {
  title: "Molecules/HolidayMeta",
  component: HolidayMeta,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof HolidayMeta>;

export const Playground: Story = {
  args: {
    day: "Monday",
    holidayWord: "Holiday",
    date: "26 January 2025",

    containerSx: {
      justifyContent: "flex-start",
    },

    daySx: {
      fontWeight: 600,
      color: "#000",
    },

    metaSx: {
      color: "#555",
    },
  },
};
