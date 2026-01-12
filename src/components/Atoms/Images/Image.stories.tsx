import type { Meta, StoryObj } from "@storybook/react";
import Image from "./Image";
import cake from "../../../assets/cake.png";

const meta: Meta<typeof Image> = {
  title: "Atoms/Image",
  component: Image,
  tags: ["autodocs"],
  args: {
    src: cake,
    alt: "Sample image",
    maxWidth: "200px",
    borderRadius: "8px",
    objectFit: "contain",
    opacity: 1,
    lazy: true,
    draggable: false,
  },
  argTypes: {
    width: { control: "text" },
    height: { control: "text" },
    maxWidth: { control: "text" },
    maxHeight: { control: "text" },
    aspectRatio: { control: "text" },
    borderRadius: { control: "text" },
    objectFit: {
      control: "select",
      options: ["contain", "cover", "fill", "none", "scale-down"],
    },
    opacity: {
      control: { type: "range", min: 0, max: 1, step: 0.1 },
    },
    margin: { control: "text" },

    lazy: { control: "boolean" },
    draggable: { control: "boolean" },
    testId: { control: "text" },
  },
};
export default meta;
export const Default: StoryObj<typeof Image> = {};
export const Avatar: StoryObj<typeof Image> = {
  args: {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    objectFit: "cover",
  },
};
export const Banner: StoryObj<typeof Image> = {
  args: {
    maxWidth: "100%",
    height: "300px",
    objectFit: "cover",
  },
};

export const WithFallback: StoryObj<typeof Image> = {
  args: {
    src: "https://broken-url.com/image.png",
    fallbackSrc: "https://via.placeholder.com/150",
    alt: "Fallback image",
    width: "150px",
  },
};
