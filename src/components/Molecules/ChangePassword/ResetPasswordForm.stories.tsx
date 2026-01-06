import type { Meta, StoryObj } from "@storybook/react";
import ResetPasswordForm from "./ResetPasswordForm";

const meta: Meta<typeof ResetPasswordForm> = {
  title: "Molecules/ResetPasswordForm",
  component: ResetPasswordForm,
  tags: ["autodocs"],
  argTypes: {
    onSubmit: { action: "submit-clicked" },
    onPasswordChange: { action: "input-changed" },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof ResetPasswordForm>;

export const Default: Story = {
    args : {
        headingLabel : "Reset password",

        inputType : "password",
        passwordPlaceholder : "Enter new password",
        confirmPasswordPlaceholder : "Enter confirm password",
        buttonLabel : "Change password",

        headingSx : {},
        inputSx : {},
        buttonSx :{},
    }
};
