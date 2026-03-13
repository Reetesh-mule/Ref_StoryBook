import type { Meta, StoryObj } from "@storybook/react";
import PaySlip from "./PaySlip";


const meta: Meta<typeof PaySlip> = {
  title: "Pages/PaySlip",
  component: PaySlip,
};
export default meta;

export const Default: StoryObj<typeof PaySlip> = {
  args :{
    
  }
};