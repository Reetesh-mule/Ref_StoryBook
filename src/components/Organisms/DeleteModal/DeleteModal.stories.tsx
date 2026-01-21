import type { Meta, StoryObj } from "@storybook/react";
import DeleteModal from "./DeleteModal";

const meta: Meta<typeof DeleteModal> = {
  title: "Organisms/DeleteModal",
  component: DeleteModal,
  tags: ["autodocs"],

  // argTypes: {
  //   onCancel: { action: "Cancel clicked" },
  //   onDelete: { action: "Confirm clicked" },
  // },
};

export default meta;

type Story = StoryObj<typeof DeleteModal>;

export const Default : Story ={
  
}

// export const Playground: Story = {
//   args: {
//     open: true,

//     title: "Delete Employee Appraisal",
//     description: "Are you sure you want to delete this employee?",
//     cancelLabel: "Cancel",
//     confirmLabel: "Delete",

//     titleSx: {
//       fontSize: "1.4rem",
//       fontWeight: 500,
//     },

//     descriptionSx: {
//       fontSize: "1rem",
//     },

//     cancelButtonSx: {
//       borderColor: "#1976d2",
//     },

//     confirmButtonSx: {
//       backgroundColor: "#d32f2f",
//     },
//   },
// };