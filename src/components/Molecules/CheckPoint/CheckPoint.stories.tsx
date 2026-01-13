// import type { Meta, StoryObj } from "@storybook/react";
// import CheckPoint from "./CheckPoint";
// const meta: Meta<typeof CheckPoint> = {
//   title: "Molecules/CheckPoint",
//   component: CheckPoint,
//   tags: ["autodocs"],
//   argTypes: {
//     textColor: {
//       control: "color",
//       description:
//         "Text color (supports any CSS color and MUI theme tokens)",
//       table: {
//         type: {
//           summary: "string | TypographyProps['color']",
//         },
//         defaultValue: { summary: "text.primary" },
//       },
//     },
//     fontWeight: {
//       control: { type: "select" },
//       options: ["300", "400", "500", "600", "700"],
//       mapping: {
//         "300": 300,
//         "400": 400,
//         "500": 500,
//         "600": 600,
//         "700": 700,
//       },
//       description: "Font weight",
//       table: {
//         type: {
//           summary: "TypographyProps['fontWeight']",
//         },
//         defaultValue: { summary: "400" },
//       },
//     },
//   },
// };
// export default meta;
// type Story = StoryObj<typeof CheckPoint>;
// export const Default: Story = {
//   args: {
//     label: "An employee database that scales",
//   },
// };
// export const MutedText: Story = {
//   args: {
//     label: "Secondary description",
//     textColor: "text.secondary",
//   },
// };
// export const BrandColor: Story = {
//   args: {
//     label: "Custom branding color",
//     textColor: "#4f46e5",
//   },
// };
// export const BoldText: Story = {
//   args: {
//     label: "Important feature",
//     fontWeight: 600,
//   },
// };
// export const BoldBrandText: Story = {
//   args: {
//     label: "Premium feature",
//     textColor: "#4f46e5",
//     fontWeight: 700,
//   },
// };
import type { Meta, StoryObj } from "@storybook/react";
import CheckPoint from "./CheckPoint";

const meta: Meta<typeof CheckPoint> = {
  title: "Molecules/CheckPoint",
  component: CheckPoint,
  tags: ["autodocs"],
  argTypes: {
    iconVariant: {
      control: "select",
      options: ["success", "error", "warning", "info", "primary"],
    },
    fontWeight: {
      control: "select",
      options: [300, 400, 500, 600, 700],
    },
    textColor: {
      control: "color", // 🎨 Color picker for text
    },
    iconColor: {
      control: "color", // 🎨 Color picker for icon
    },
    gap: {
      control: { type: "number", min: 0, max: 10, step: 0.5 },
    },
    style: {
      control: "object", // Allow modifying wrapper style
    },
    customIcon: {
      table: { disable: true }, // hide escape hatch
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

export const CustomColors: Story = {
  args: {
    label: "Custom text & icon colors",
    textColor: "#4f46e5",
    iconColor: "#f59e0b",
  },
};

export const CustomGap: Story = {
  args: {
    label: "Spacing between icon and text",
    gap: 2,
  },
};

export const CustomStyle: Story = {
  args: {
    label: "Custom wrapper style",
    style: { backgroundColor: "#f3f4f6", padding: 8, borderRadius: 4 },
  },
};
