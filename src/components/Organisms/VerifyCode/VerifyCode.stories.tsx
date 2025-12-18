import type { Meta, StoryObj } from "@storybook/react-vite";
import VerifyCode from "./VerifyCode";

const meta : Meta <typeof VerifyCode> = {
    title : "Organisms/VerifyCode",
    component : VerifyCode,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof VerifyCode> ={
    args : {
        headingLabel : "This is VerifyCode"
    }
}