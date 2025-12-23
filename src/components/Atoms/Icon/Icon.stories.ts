import type { Meta, StoryObj } from "@storybook/react-vite";
import Icon from "./Icon";

const meta : Meta <typeof Icon> = {
    title : "Atoms/Icon",
    component : Icon
}
export default meta;

export const Default : StoryObj<typeof Icon> = {
    args :{
        icon : "This icon"
    }
}

