import type { Meta, StoryObj } from "@storybook/react";
import CreateTask from "./CreateTask";

const meta: Meta<typeof CreateTask> = {
  title: "Pages/CreateTask",
  component: CreateTask,
};
export default meta;

export const Default: StoryObj<typeof CreateTask> = {
  args :{
    
  }
};
