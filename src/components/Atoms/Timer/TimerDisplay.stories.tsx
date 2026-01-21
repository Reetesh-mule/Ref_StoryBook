import type { Meta, StoryObj } from "@storybook/react";
import TimerDisplay from "./TimerDisplay";

const meta: Meta<typeof TimerDisplay> = {
  title: "Atoms/TimerDisplay",
  component: TimerDisplay,
};

export default meta;
type Story = StoryObj<typeof TimerDisplay>;

export const Default: Story = {
  args: {
    value: "00:15:22",
    timerDisplayStyle : {}
  },
};

export const LongRunning: Story = {
  args: {
    value: "12:45:59",
    timerDisplayStyle : {}
  },
};

export const ShortTime: Story = {
  args: {
    value: "00:01:08",
    timerDisplayStyle : {}
  },
};
