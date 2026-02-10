import type { Meta, StoryObj } from "@storybook/react";
import ClientDetails from "./ClientDetails";

const meta: Meta<typeof ClientDetails> = {
  title: "Pages/ClientDetails",
  component: ClientDetails,
};
export default meta;

export const Default: StoryObj<typeof ClientDetails> = {
  args :{
    
  }
};
