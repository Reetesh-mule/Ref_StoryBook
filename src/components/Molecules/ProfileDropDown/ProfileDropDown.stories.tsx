import type { Meta, StoryObj } from "@storybook/react-vite";
import ProfileDropDown from "./ProfileDropDown";

const meta : Meta <typeof ProfileDropDown> = {
    title : "Atoms/ProfileDropDown",
    component : ProfileDropDown
}
export default meta;

export const Default : StoryObj<typeof ProfileDropDown> ={
    args : {
       
    }
}