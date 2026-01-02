import type { Meta, StoryObj } from "@storybook/react";
import ScrollDialog from "./ScrollDialog";

const meta: Meta<typeof ScrollDialog> = {
  title: "Molecules/ScrollDialog",
  component: ScrollDialog,
  args: {
    buttonLabelPaper: "scroll=paper",
    buttonLabelBody: "scroll=body",
  },
};

export default meta;

type Story = StoryObj<typeof ScrollDialog>;

export const Default: Story = {};
