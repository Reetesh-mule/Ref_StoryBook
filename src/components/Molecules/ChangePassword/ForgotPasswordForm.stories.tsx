import type { Meta, StoryObj } from "@storybook/react";
import ForgotPasswordForm from "./ForgotPasswordForm";

const meta: Meta<typeof ForgotPasswordForm> = {
  title: "Molecules/ForgotPasswordForm",
  component: ForgotPasswordForm,
  tags: ["autodocs"],
  argTypes: {
    onSubmit: { action: "submit-clicked" },
    onInputChange: { action: "input-changed" },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof ForgotPasswordForm>;

export const Default: Story = {
    args : {
        headingLabel : "Forgot Password",

        inputType : "email",
        inputPlaceholder : "Enter your regitered mail",
        buttonLabel : "Send Code",

        headingSx : {},
        inputSx : {},
        buttonSx :{},
    }
};


