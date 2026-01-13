import type { Meta, StoryObj } from "@storybook/react-vite";
import Signup from "./Signup";

const meta: Meta<typeof Signup> = {
  title: "Organisms/Signup",
  component: Signup,
  tags: ["autodocs"],
};

export default meta;

export const Default: StoryObj<typeof Signup> = {};


export const WithSubmitAction: StoryObj<typeof Signup> = {
  args: {
    containerSx :{},
    headingSx :{}, 
    buttonSx :{}, 
    lockIconSx :{}, 
    inputSx :{},
    hyperLinkLabel: "Already have an account? Sign In",
    hyperLinkSx :{},
    onSubmit: (data) => {
      console.log("Signup Data:", data);
    },
  },
};
