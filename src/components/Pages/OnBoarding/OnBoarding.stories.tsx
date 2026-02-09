import type { Meta, StoryObj } from "@storybook/react";
import OnBoarding from "./OnBoarding";

const meta: Meta<typeof OnBoarding> = {
  title: "Pages/OnBoarding",
  component: OnBoarding,
};
export default meta;

export const Default: StoryObj<typeof OnBoarding> = {
  args :{
    
  }
};
