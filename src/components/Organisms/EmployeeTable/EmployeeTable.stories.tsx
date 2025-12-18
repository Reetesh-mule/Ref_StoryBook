import type { Meta, StoryObj } from "@storybook/react-vite";
import EmployeeTable from "./EmployeeTable";

const meta: Meta<typeof EmployeeTable> ={
    title:"Organisms/EmployeeTable",
    component : EmployeeTable,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof EmployeeTable> = {
    args :{
        
    }
}