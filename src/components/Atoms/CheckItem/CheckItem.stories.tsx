import type { Meta, StoryObj } from "@storybook/react-vite";
import CheckItem from "./CheckItem";

const meta : Meta<typeof CheckItem> = {
    title : "Molecules/Checkitem",
    component : CheckItem
}
export default meta;

export const Default : StoryObj<typeof CheckItem> = {
    args :{
        textParagraph : "Ready for Innovation",     
    }
}