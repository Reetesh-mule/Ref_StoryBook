import type { Meta, StoryObj } from "@storybook/react-vite";
import EditEmployee from "./EditEmployee";

const meta: Meta<typeof EditEmployee> ={
    title:"Organisms/EditEmployee",
    component : EditEmployee,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof EditEmployee> = {
    args :{
        
    }
}