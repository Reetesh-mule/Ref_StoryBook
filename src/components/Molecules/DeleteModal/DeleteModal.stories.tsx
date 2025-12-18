import type { Meta, StoryObj } from "@storybook/react-vite";
import DeleteModal from "./DeleteModal";

const meta : Meta <typeof DeleteModal> = {
    title : "Molecules/DeleteModal",
    component : DeleteModal,
    tags : ["autodocs"]
}
export default meta;

export const Default: StoryObj <typeof DeleteModal> = {
    args : {
        open : true
    }
}