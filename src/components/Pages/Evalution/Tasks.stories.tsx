import type { Meta, StoryObj } from "@storybook/react";
import Tasks from "./Tasks";

const meta: Meta<typeof Tasks> = {
  title: "Pages/Tasks",
  component: Tasks,
};
export default meta;

export const Default: StoryObj<typeof Tasks> = {
  args :{
    
  }
};
