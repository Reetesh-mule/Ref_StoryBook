import type { Meta, StoryObj } from "@storybook/react-vite";
import IndustryBox from "./IndustryBox";

const meta : Meta <typeof IndustryBox> = {
    title : "Organisms/IndustryBox",
    component : IndustryBox,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof IndustryBox> ={
    args : {
        headingLabel : "This is IndustryBox"
    }
}