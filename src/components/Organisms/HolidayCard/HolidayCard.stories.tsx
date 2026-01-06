import type { Meta, StoryObj } from "@storybook/react";
import HolidayCard from "./HolidayCard";

const meta: Meta<typeof HolidayCard> = {
  title: "Organisms/HolidayCard",
  component: HolidayCard,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof HolidayCard>;

export const Playground: Story = {
  args: {
    title: "Republic Day",
    day: "Monday",
    date: "26 January 2025",

    containerSx: {
      maxWidth: 320,
    },

    titleSx: {
      color: "#000",
    },

    metaContainerSx: {
      mt: 0.5,
    },
  },
};
