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

    boxSx :{
      backgroundColor: "#0066b2",
      padding: "30px ",
    },

    buttonSx :{
      backgroundColor:"#ffffff",
      color:"#000000",
      hoverBg:"#720e9e",
      hoverColor:"#ffffff",
    }
  },
};
