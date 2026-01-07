import type { Meta, StoryObj } from "@storybook/react";
import EditEmployeeForm from "./EditEmployeeForm";

const meta: Meta<typeof EditEmployeeForm> = {
  title: "Organisms/EditEmployeeForm",
  component: EditEmployeeForm,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof EditEmployeeForm>;

export const CreateEmployee: Story = {
  args: {
    isEdit: false,
  },
};

export const UpdateEmployee: Story = {
  args: {
    isEdit: true,
  },
};

export const WithSubmitHandler: Story = {
  args: {
    isEdit: true,
    onSubmit: () => alert("Form submitted"),
  },
};
