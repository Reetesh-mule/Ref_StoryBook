import type { Meta, StoryObj } from "@storybook/react-vite";
import ViewEmployeeDetails from "./ViewEmployeeDetails";

const meta: Meta<typeof ViewEmployeeDetails> ={
    title:"Molecules/ViewEmployeeDetails",
    component : ViewEmployeeDetails,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof ViewEmployeeDetails> = {
    args :{
        
    }
}