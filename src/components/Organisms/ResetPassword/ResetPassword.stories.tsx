import type { Meta, StoryObj } from "@storybook/react-vite";
import ResetPassword from "./ResetPassword";

const meta : Meta <typeof ResetPassword> = {
    title : "Organisms/ResetPassword",
    component : ResetPassword,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof ResetPassword> ={
    args : {
        headingLabel : "This is ResetPassword"
    }
}