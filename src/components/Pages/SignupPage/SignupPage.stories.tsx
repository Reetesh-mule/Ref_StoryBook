import type { Meta, StoryObj } from "@storybook/react";
import SignupPage from "./SignupPage";

const meta: Meta<typeof SignupPage> = {
  title: "Pages/SignupPage",
  component: SignupPage,
};
export default meta;

export const Default: StoryObj<typeof SignupPage> = {
  args :{
    text : [
   
  ],
  }
};
