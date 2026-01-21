import type { Meta, StoryObj } from "@storybook/react";
import ConfirmationModal from "./ConfirmationModal";

const meta: Meta<typeof ConfirmationModal> = {
  title: "Organisms/ConfirmationModal",
  component: ConfirmationModal,
  tags: ["autodocs"],

  argTypes: {
    
  },
};

export default meta;

type Story = StoryObj<typeof ConfirmationModal>;

export const Default : Story ={
  
}

// export const Playground: Story = {
//   args: {
//     open: true,

//     title: "Are you sure?",
//     description: "You won't be able to revert this!",
//     cancelLabel: "Cancel",
//     confirmLabel: "Yes, submit it!",

//     titleSx: {
//       fontSize: "1.5rem",
//       fontWeight: 500,
//     },

//     descriptionSx: {
//       fontSize: "1rem",
//     },
//     onCancel: ()=>{
//         alert("Cancel button clicked");
//     },
//     onConfirm: ()=> {
//         alert("Confirm button clicked");
//     },
//     cancelButtonSx: {
//       backgroundColor: "#757575",
//       textTransform: "capitalize",
//     },

//     confirmButtonSx: {
//       backgroundColor: "#1976d2",
//       textTransform: "capitalize",
//     },
//   },
// };
