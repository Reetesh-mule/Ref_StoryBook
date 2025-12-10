import type{ Meta, StoryObj } from "@storybook/react-vite";
import HeadingH3 from "./HeadingH3";

const meta : Meta <typeof HeadingH3> = {
    title : "Atoms/HeadingH3",
    component : HeadingH3
}
export default meta;

export const Default : StoryObj<typeof HeadingH3> = {
    args :{
        h3Text : "This heading h3"
    }
}