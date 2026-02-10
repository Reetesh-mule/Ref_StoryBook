import type { Meta, StoryObj } from "@storybook/react";
import ViewDetails from "./ViewDetails";

const meta: Meta<typeof ViewDetails> = {
  title: "Pages/ViewDetails",
  component: ViewDetails,
};
export default meta;

export const Default: StoryObj<typeof ViewDetails> = {
  args :{
    
  }
};
