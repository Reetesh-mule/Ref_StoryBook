import type { Meta, StoryObj } from "@storybook/react";
import GroupOfButtons from "./GroupOfButtons";

const meta: Meta<typeof GroupOfButtons> = {
  title: "Molecules/GroupOfButtons",
  component: GroupOfButtons,
  tags: ["autodocs"]
};
export default meta;

export const Default: StoryObj<typeof GroupOfButtons> = {
  args: {
    boxArray: ["FASTEST", "AI INTEGRATION", "QUICK CHAT SUPPORT", "EASY TO USE"],

    buttonsBoxStyle :{
      backgroundColor: "#0066b2",
      padding: "30px ",
    },

    buttonsStyle :{
      backgroundColor:"#ffffff",
      color:"#000000",
    }
  },
};
