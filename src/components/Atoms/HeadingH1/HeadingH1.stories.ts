import type { Meta, StoryObj } from "@storybook/react-vite";
import HeadingH1 from "./HeadingH1";

const meta : Meta <typeof HeadingH1> = {
    title : "Atoms/HeadingH1",
    component : HeadingH1
}
export default meta;

export const Default : StoryObj<typeof HeadingH1> ={
    args : {
        label : "This is heading"
    }
}