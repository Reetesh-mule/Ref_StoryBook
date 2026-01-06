import type { Meta, StoryObj } from "@storybook/react";
import ResetPasswordPage from "./ResetPasswordPage";

const meta: Meta<typeof ResetPasswordPage> = {
  title: "Pages/ResetPasswordPage",
  component: ResetPasswordPage,
};
export default meta;

export const Default: StoryObj<typeof ResetPasswordPage> = {
  args :{
    text : [
   
  ],
  }
};
