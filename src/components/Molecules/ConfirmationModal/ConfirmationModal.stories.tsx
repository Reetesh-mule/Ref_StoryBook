import type { Meta, StoryObj } from "@storybook/react-vite";
import ConfirmationModal from "./ConfirmationModal";

const meta : Meta <typeof ConfirmationModal> = {
    title : "Molecules/ConfirmationModal",
    component : ConfirmationModal,
    tags : ["autodocs"]
}
export default meta;

export const Default: StoryObj <typeof ConfirmationModal> = {
    args : {
        show : "Show string"
    }
}