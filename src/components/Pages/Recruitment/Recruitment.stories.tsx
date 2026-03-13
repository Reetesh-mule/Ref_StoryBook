
import type { Meta, StoryObj } from "@storybook/react";
import Recruitment from "./Recruitment";

const meta: Meta<typeof Recruitment> = {
  title: "Pages/Recruitment",
  component: Recruitment,
};

export default meta;

export const Default: StoryObj<typeof Recruitment> = {
  args: {
    rows: [{
      "Recruitment_ID": 1,
      "Name_of_Position": "Software Developer",
      "Skills": "React JS, Java, SpringBoot, HTML, MySQL",
      "No_of_Position": 2,
      "No_of_Application": 100,
      "Status": "Inactive"
    }, {
      "Recruitment_ID": 6,
      "Name_of_Position": "SDE",
      "Skills": "React JS, Python, C++, HTML, CSS",
      "No_of_Position": 1,
      "No_of_Application": 0,
      "Status": "Inactive"
    }, {
      "Recruitment_ID": 7,
      "Name_of_Position": "Frontend Developer",
      "Skills": "React JS, TypeScript, HTML, CSS, Material UI",
      "No_of_Position": 2,
      "No_of_Application": 45,
      "Status": "Active"
    }],
  },
};
