import type { Meta, StoryObj } from "@storybook/react";
import VerifyCodePage from "./VerifyCodePage";

const meta: Meta<typeof VerifyCodePage> = {
  title: "Pages/VerifyCodePage",
  component: VerifyCodePage,
};
export default meta;

export const Default: StoryObj<typeof VerifyCodePage> = {
  args :{
    text : [
   
  ],
  }
};
