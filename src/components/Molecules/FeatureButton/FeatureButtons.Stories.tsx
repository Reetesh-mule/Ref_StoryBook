import type { Meta, StoryObj } from "@storybook/react";
import FeatureButtons from "./FeatureButtons";

const meta: Meta<typeof FeatureButtons> = {
  title: "Molecules/FeatureItem",
  component: FeatureButtons,
};
export default meta;

export const Default: StoryObj<typeof FeatureButtons> = {
  args: {
    boxArray: ["Feature Title"],
  },
};
