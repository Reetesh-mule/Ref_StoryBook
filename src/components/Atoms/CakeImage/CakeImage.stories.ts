import type { Meta, StoryObj } from "@storybook/react";
import CakeImage from "./CakeImage";
import cake from "../../../assets/cake.png";
const meta: Meta<typeof CakeImage> = {
    title: "Atoms/CakeImage",
    component: CakeImage,
    args: {
        src: cake,
        alt: "Birthday Cake",
        size: "1.5625rem",
    },
    argTypes: {
        size: { control: "text" },
        margin: { control: "text" },
    },
};

export default meta;
export const Default: StoryObj<typeof CakeImage> = {};
