import type { Meta, StoryObj } from "@storybook/react-vite";
import HrFeaturesImage from "./HrFeaturesImage";

const meta : Meta<typeof HrFeaturesImage> = {
    title : "Atoms/HrFeatureImage",
    component : HrFeaturesImage
}
export default meta;

export const Default : StoryObj <typeof HrFeaturesImage> = {
    args :{
        src : "",
        alt : "This is image"
    }
}