import type { Meta, StoryObj } from "@storybook/react-vite";
import EmployeeList from "./EmployeeList";

const meta: Meta<typeof EmployeeList> ={
    title:"Pages/EmployeeList",
    component : EmployeeList,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof EmployeeList> = {
    args :{
        
    }
}