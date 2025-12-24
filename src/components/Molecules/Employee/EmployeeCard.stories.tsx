import type { Meta, StoryObj } from "@storybook/react-vite";
import EmployeeCard from "./EmployeeCard";

const meta: Meta<typeof EmployeeCard> ={
    title:"Molecules/EmployeeCard",
    component : EmployeeCard,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof EmployeeCard> = {
    args :{
        
    }
}