import type { Meta, StoryObj } from "@storybook/react-vite";
import Signup from "./Signup";

const meta : Meta<typeof Signup> ={
    title : "Molecules/Signup",
    component : Signup,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof Signup>={
    args:{
        
    }
}