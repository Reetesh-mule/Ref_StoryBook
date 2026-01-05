import type { Meta, StoryObj } from "@storybook/react";
import FullscreenLoader from "./FullscreenLoader";

const meta : Meta<typeof FullscreenLoader> ={
    title : "Organisms/FullscreenLoader",
    component : FullscreenLoader,
    tags : ["autodocs"]
}
export default meta;

export const Default: StoryObj<typeof FullscreenLoader> ={
    args:{
        
    }
}
