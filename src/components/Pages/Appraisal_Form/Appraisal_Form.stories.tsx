import type { Meta, StoryObj } from "@storybook/react";
import AppraisalForm from "./Appraisal_Form";

const meta: Meta<typeof AppraisalForm> = {
  title: "Pages/AppraisalForm",
  component: AppraisalForm,
};
export default meta;

export const Default: StoryObj<typeof AppraisalForm> = {
  args :{ }
};
