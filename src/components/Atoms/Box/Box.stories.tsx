import type { Meta, StoryObj } from "@storybook/react";
import Button from "./Box";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
};
export default meta;

export const Default: StoryObj<typeof Button> = {
  args: {
    label: "Button",
  },
};

// export const Primary: Story = {
//   args: {
//     label: "Click Me",
//   },
// };

// export const Secondary: Story = {
//   args: {
//     label: "Create User",
//     backgroundColor : "red",
//     onClick : ()=> alert("alert"),
//     size : 'large',
//   },
// };

// export const Large : Story={
//   args : {
//     label: "Watch",
//     size : 'medium',
//   }
// }

