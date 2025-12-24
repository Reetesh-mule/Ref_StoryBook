import type { Meta, StoryObj } from "@storybook/react";
import DemoTemplate from "./DemoTemplate";

const meta: Meta<typeof DemoTemplate> = {
  title: "Templates/DemoTemplate",
  component: DemoTemplate,
};

export default meta;

export const Default:StoryObj<typeof DemoTemplate> = {};
