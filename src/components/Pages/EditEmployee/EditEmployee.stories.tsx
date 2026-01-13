import type { Meta, StoryObj } from "@storybook/react";
import EditEmployee from "./EditEmployee";

const meta: Meta<typeof EditEmployee> = {
  title: "Pages/EditEmployee",
  component: EditEmployee,
};
export default meta;

export const Default: StoryObj<typeof EditEmployee> = {
  args :{
    
  }
};
