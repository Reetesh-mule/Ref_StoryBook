import type { Meta, StoryObj } from "@storybook/react";
import AtomDialog from "./Dialog";
import { useState } from "react";
import DialogButton from "../DialogButton/DialogButton";

const Wrapper = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <DialogButton onClick={() => setOpen(true)}>Open Dialog</DialogButton>
      <AtomDialog open={open} onClose={() => setOpen(false)}>
        <div style={{ padding: 20 }}>Dialog Content</div>
      </AtomDialog>
    </>
  );
};

const meta: Meta<typeof AtomDialog> = {
  title: "Atoms/Dialog",
  component: AtomDialog,
};

export default meta;
type Story = StoryObj<typeof AtomDialog>;

export const Preview: Story = {
  render: () => <Wrapper />,
};
