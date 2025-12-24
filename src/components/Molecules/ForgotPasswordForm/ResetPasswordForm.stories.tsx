import type { Meta, StoryObj } from "@storybook/react-vite";
import ResetPasswordForm from "./ResetPasswordForm";

const meta : Meta <typeof ResetPasswordForm> = {
    title : "Molecules/ResetPasswordForm",
    component : ResetPasswordForm,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof ResetPasswordForm> ={
    args : {
        headingLabel : "This is ResetPasswordForm"
    }
}