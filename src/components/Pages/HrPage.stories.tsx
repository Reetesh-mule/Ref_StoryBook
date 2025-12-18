import type { Meta, StoryObj } from "@storybook/react";
import HrPage from "./HrPage";

const meta: Meta<typeof HrPage> = {
  title: "Pages/HrPage",
  component: HrPage,
};
export default meta;

export const Default: StoryObj<typeof HrPage> = {
  args :{
    text : [
   
  ],
  }
};
