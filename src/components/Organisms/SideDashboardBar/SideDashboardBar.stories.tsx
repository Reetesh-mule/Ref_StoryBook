import type { Meta, StoryObj } from "@storybook/react-vite";
import SideDashboardBar from "./SideDashboardBar";

const meta : Meta <typeof SideDashboardBar> = {
    title : "Atoms/SideDashboardBar",
    component : SideDashboardBar
}
export default meta;

export const Default : StoryObj<typeof SideDashboardBar> ={
    args : {
       
    }
}