import type { Meta, StoryObj } from "@storybook/react";
import ViewEmployeeDetails from "./ViewEmployeeDetails";

const meta: Meta<typeof ViewEmployeeDetails> = {
  title: "Pages/ViewEmployeeDetails",
  component: ViewEmployeeDetails,
};
export default meta;

export const Default: StoryObj<typeof ViewEmployeeDetails> = {
  args :{
    
  }
};
