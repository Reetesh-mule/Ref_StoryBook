import type { Meta, StoryObj } from "@storybook/react-vite";
import InputForm from "./InputForm";

const meta: Meta<typeof InputForm> ={
    title:"Molecules/InputForm",
    component : InputForm,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof InputForm> = {
    args :{
        
    }
}