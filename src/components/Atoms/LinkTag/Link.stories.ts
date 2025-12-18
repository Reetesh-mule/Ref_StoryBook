import type { Meta, StoryObj } from "@storybook/react-vite";
import Link from "./Link";


const meta : Meta<typeof Link> = {
    title : "Atoms/Link",
    component : Link
}
export default meta;

export const Default : StoryObj <typeof Link> = {
    args :{
        label : "Click here",
        src : "",
        textDecoration : "none",
        color : "blue",
    }
}