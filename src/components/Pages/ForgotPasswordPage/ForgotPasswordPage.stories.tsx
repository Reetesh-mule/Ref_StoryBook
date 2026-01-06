import type { Meta, StoryObj } from "@storybook/react";
import ForgotPasswordPage from "./ForgotPasswordPage";

const meta: Meta<typeof ForgotPasswordPage> = {
  title: "Pages/ForgotPasswordPage",
  component: ForgotPasswordPage,
};
export default meta;

export const Default: StoryObj<typeof ForgotPasswordPage> = {
  args :{
    text : [
   
  ],
  }
};
