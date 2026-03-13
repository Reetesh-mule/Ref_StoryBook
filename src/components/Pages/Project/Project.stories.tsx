import type { Meta, StoryObj } from "@storybook/react";
import Project from "./Project";


const meta: Meta<typeof Project> = {
  title: "Pages/Project",
  component: Project,
};
export default meta;

export const Default: StoryObj<typeof Project> = {
  args :{
    
  }
};