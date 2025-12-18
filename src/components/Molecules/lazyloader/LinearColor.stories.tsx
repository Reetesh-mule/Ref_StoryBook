import type {Meta, StoryObj} from "@storybook/react-vite"
import LinearColor from "./LinearColor"

const meta : Meta<typeof LinearColor> = {
    title : "Molecules/LinearColor",
    component : LinearColor,
    tags : ["autodocs"]
}
export default meta;

export const Default : StoryObj<typeof LinearColor> = {
    args : {
        
    }
}