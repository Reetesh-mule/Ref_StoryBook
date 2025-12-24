import type { Meta, StoryObj } from "@storybook/react-vite";
import Paragraph from "./Paragraph";

const meta : Meta<typeof Paragraph> = {
    title : "Atoms/Paragraph",
    component : Paragraph
}
export default meta;

export const Default : StoryObj<typeof Paragraph> = {
    args : {
        paragraph : "This is paragraph"
    }
}