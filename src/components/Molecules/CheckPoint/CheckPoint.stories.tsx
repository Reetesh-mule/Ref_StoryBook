import type { Meta, StoryObj } from "@storybook/react";
import CheckPoint from "./CheckPoint";
const meta: Meta<typeof CheckPoint> = {
  title: "Molecules/CheckPoint",
  component: CheckPoint,
  tags: ["autodocs"],
  argTypes: {
    textColor: {
      control: "color",
      description:
        "Text color (supports any CSS color and MUI theme tokens)",
      table: {
        type: {
          summary: "string | TypographyProps['color']",
        },
        defaultValue: { summary: "text.primary" },
      },
    },
    fontWeight: {
      control: { type: "select" },
      options: ["300", "400", "500", "600", "700"],
      mapping: {
        "300": 300,
        "400": 400,
        "500": 500,
        "600": 600,
        "700": 700,
      },
      description: "Font weight",
      table: {
        type: {
          summary: "TypographyProps['fontWeight']",
        },
        defaultValue: { summary: "400" },
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof CheckPoint>;
export const Default: Story = {
  args: {
    label: "An employee database that scales",
  },
};
export const MutedText: Story = {
  args: {
    label: "Secondary description",
    textColor: "text.secondary",
  },
};
export const BrandColor: Story = {
  args: {
    label: "Custom branding color",
    textColor: "#4f46e5",
  },
};
export const BoldText: Story = {
  args: {
    label: "Important feature",
    fontWeight: 600,
  },
};
export const BoldBrandText: Story = {
  args: {
    label: "Premium feature",
    textColor: "#4f46e5",
    fontWeight: 700,
  },
};
