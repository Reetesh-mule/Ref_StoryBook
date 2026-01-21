import type { Meta, StoryObj } from "@storybook/react";
import Dialog from "./Dialog";
import type { DialogAction } from "./Dialog.types";
import Button from "../../Atoms/Button/Button";
import React from "react";

const meta: Meta<typeof Dialog> = {
  title: "Molecules/Dialogbox",
  component: Dialog,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "radio" },
      options: ["confirmation", "delete", "info", "custom"],
    },
    open: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Dialog>;

export const Confirmation: Story = {
  args: {
    open: true,
    title: "Confirm Action",
    description: "Are you sure you want to proceed?",
    variant: "confirmation",
    actions: [
      {
        label: "Cancel",
        variant: "secondary",
        onClick: () => alert("Cancel clicked"),
        buttonStyle : {}
      },
      {
        label: "Confirm",
        onClick: () => alert("Confirmed"),
        buttonStyle : {}
      },
    ],
  },
};

export const Delete: Story = {
  args: {
    open: true,
    title: "Delete User",
    description:
      "This action will permanently delete the user. This cannot be undone.",
    variant: "delete",
    actions: [
      {
        label: "Cancel",
        variant: "secondary",
        onClick: () => alert("Cancel clicked"),
      },
      {
        label: "Delete",
        variant: "danger",
        onClick: () => alert("User deleted"),
      },
    ],
  },
};


export const Info: Story = {
  args: {
    open: true,
    title: "Information",
    description: "Your changes have been saved successfully.",
    variant: "info",
    actions: [
      {
        label: "OK",
        onClick: () => alert("OK clicked"),
      },
    ],
  },
};

export const WithCloseIcon: Story = {
  args: {
    open: true,
    title: "Closable Dialog",
    description: "You can close this dialog using the ✕ icon.",
    onClose: () => alert("Dialog closed"),
    actions: [
      {
        label: "Close",
        onClick: () => alert("Close button clicked"),
      },
    ],
  },
};


export const CustomContent: Story = {
  args: {
    open: true,
    title: "Custom Dialog",
    variant: "custom",
    description: (
      <div>
        <p>This dialog accepts any JSX.</p>
        <ul>
          <li>Forms</li>
          <li>Warnings</li>
          <li>Custom layouts</li>
        </ul>
      </div>
    ),
    actions: [
      {
        label: "Cancel",
        variant: "secondary",
        onClick: () => alert("Cancel"),
      },
      {
        label: "Submit",
        onClick: () => alert("Submitted"),
      },
    ],
  },
};


export const Controlled: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false);

    const actions: DialogAction[] = [
      {
        label: "Cancel",
        variant: "secondary",
        onClick: () => setOpen(false),
      },
      {
        label: "Confirm",
        onClick: () => {
          alert("Confirmed");
          setOpen(false);
        },
      },
    ];

    return (
      <>
        <Button label="Open Dialog" onClick={() => setOpen(true)} />
        <Dialog
          open={open}
          title="Controlled Dialog"
          description="This dialog is controlled via state."
          actions={actions}
          onClose={() => setOpen(false)}
        />
      </>
    );
  },
};
