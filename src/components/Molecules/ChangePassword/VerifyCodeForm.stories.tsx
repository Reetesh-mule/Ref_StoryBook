import type { Meta, StoryObj } from "@storybook/react";
import VerifyCodeForm from "./VerifyCodeForm";

const meta: Meta<typeof VerifyCodeForm> = {
  title: "Molecules/VerifyCodeForm",
  component: VerifyCodeForm,
  tags: ["autodocs"],
  argTypes: {
    onSubmit: { action: "submit-clicked" },
    onCodeChange: { action: "input-changed" },
  },
};

export default meta;
type Story = StoryObj<typeof VerifyCodeForm>;

export const Default: Story = {
    args : {
        headingLabel : "Verify Code",

        inputType : "number",
        placeholder : "Enter a code",
        buttonLabel : "Confirm",

        headingSx : {},
        inputSx : {},
        buttonSx :{},
    }
};


