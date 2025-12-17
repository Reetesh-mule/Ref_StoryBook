import type { Meta, StoryObj } from "@storybook/react-vite";
import ForgotPassword from "./ForgotPassword";

const meta : Meta <typeof ForgotPassword> = {
    title : "Organisms/ForgotPassword",
    component : ForgotPassword,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof ForgotPassword> ={
    args : {
        headingLabel : "This is ForgotPassword"
    }
}