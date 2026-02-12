import type { Meta, StoryObj } from "@storybook/react";
import ViewPost from "./ViewPost";

const meta: Meta<typeof ViewPost> = {
  title: "Pages/LinkedInPOC/ViewPost",
  component: ViewPost,
};
export default meta;

export const Default: StoryObj<typeof ViewPost> = {
  args :{
    
  }
};
