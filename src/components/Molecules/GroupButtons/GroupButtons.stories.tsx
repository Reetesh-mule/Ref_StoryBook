import type { Meta, StoryObj } from "@storybook/react-vite";
import GroupButtons from "./GroupButtons";

const meta : Meta<typeof GroupButtons> ={
    title : "Molecules/GroupButtons",
    component : GroupButtons,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof GroupButtons>={
    args:{
        
    }
}