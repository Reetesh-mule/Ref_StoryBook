import type { Meta, StoryObj } from "@storybook/react";
import Project from "./Project";
import type { ProjectData } from "./Project";

const meta: Meta<typeof Project> = {
  title: "Pages/Project",
  component: Project,
  argTypes: {
    rows: {
      control: "object",
      description: "Array of project rows",
    },
  },
};
export default meta;

export const Default: StoryObj<typeof Project> = {
  args: {
    rows: [
      {
        Identification: 1,
        Name: "Project A",
        Contract: "Contract A",
        Billable_WBS: "WBS-101",
        Non_Billable_WBS: "WBS-201",
      },
      {
        Identification: 2,
        Name: "Project B",
        Contract: "Contract B",
        Billable_WBS: "WBS-102",
        Non_Billable_WBS: "WBS-202",
      },
    ] as ProjectData[],
  },
};
