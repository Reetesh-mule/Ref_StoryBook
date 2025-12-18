import type { Meta, StoryObj } from "@storybook/react-vite";
import ForgotPasswordForm from "./ForgotPasswordForm";

const meta : Meta <typeof ForgotPasswordForm> = {
    title : "Molecules/ForgotPasswordForm",
    component : ForgotPasswordForm,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof ForgotPasswordForm> ={
    args : {
        headingLabel : "This is ForgotPasswordForm"
    }
}