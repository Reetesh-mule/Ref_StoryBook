import type { Meta, StoryObj } from "@storybook/react-vite";
import Loader from "./Loader";

const meta : Meta<typeof Loader> ={
    title : "Molecules/Loader",
    component : Loader,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof Loader>={
    args:{
        
    }
}