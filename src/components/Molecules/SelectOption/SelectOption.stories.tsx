import type { Meta, StoryObj } from "@storybook/react-vite";
import SelectOption from "./SelectOption";

const meta: Meta<typeof SelectOption> ={
    title:"Molecules/SelectOption",
    component : SelectOption,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof SelectOption> = {
    args :{
        
    }
}