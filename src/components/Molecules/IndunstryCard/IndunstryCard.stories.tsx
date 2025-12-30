import type { Meta, StoryObj } from "@storybook/react";
import IndunstryCard from "./IndunstryCard";

const meta: Meta<typeof IndunstryCard> = {
  title: "Molecules/IndunstryCard",
  component: IndunstryCard,
};
export default meta;

export const Default: StoryObj<typeof IndunstryCard> = {
  args: {
    headingTitle: "Indunstry Card",
  },
};