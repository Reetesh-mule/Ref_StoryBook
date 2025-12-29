import type { Meta, StoryObj } from "@storybook/react-vite";
import Heading from "./Heading";

const meta : Meta <typeof Heading> = {
    title : "Atoms/Heading",
    component : Heading
}
export default meta;

export const Default : StoryObj<typeof Heading> ={
    args : {
       label : "This is Heading",
    }
}