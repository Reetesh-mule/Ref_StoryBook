import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import WorkTimer from "./WorkTimer";

const meta: Meta<typeof WorkTimer> = {
  title: "Molecules/WorkTimer",
  component: WorkTimer,
};

export default meta;
type Story = StoryObj<typeof WorkTimer>;

export const Interactive: Story = {
  render: () => {
    const [checkedIn, setCheckedIn] = useState(false);

    return (
      <WorkTimer
        isCheckedIn={checkedIn}
        onCheckIn={() => setCheckedIn(true)}
        onCheckOut={() => setCheckedIn(false)}
      />
    );
  },
};
