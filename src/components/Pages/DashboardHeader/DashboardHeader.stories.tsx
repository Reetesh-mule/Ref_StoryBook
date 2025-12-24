import type { Meta, StoryObj } from "@storybook/react-vite";
import DashboardHeader from "./DashboardHeader";

const meta : Meta<typeof DashboardHeader> = {
    title : "Pages/DashboardHeader",
    component : DashboardHeader
}
export default meta;

export const Default : StoryObj<typeof DashboardHeader> = {
    args : {
      
    }
}