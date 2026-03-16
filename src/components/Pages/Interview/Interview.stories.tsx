import type { Meta, StoryObj } from "@storybook/react";
import Interview from "./Interview";
// import type { JobRole } from "./Interview";

const meta: Meta<typeof Interview> = {
  title: "Pages/Interview",
  component: Interview,
  parameters: {
    layout: "fullscreen"
  }
};

export default meta;

type Story = StoryObj<typeof Interview>;

export const Default: Story = {
  args: {
    roles: [
      {
        jobId: 1,
        title: "React Developer",
        description:
          "Develop and maintain web applications using React. Collaborate with cross-functional teams."
      },
      {
        jobId: 2,
        title: "JavaScript Developer",
        description:
          "Write clean, maintainable and efficient JavaScript code for front-end and back-end."
      },
      {
        jobId: 3,
        title: "Node.js Developer",
        description:
          "Develop server-side logic using Node.js and ensure high performance."
      },
      {
        jobId: 4,
        title: "Full Stack Developer",
        description:
          "Work on both front-end and back-end development of modern web applications."
      },
      {
        jobId: 5,
        title: "Data Scientist",
        description:
          "Analyze and interpret complex data sets to solve business problems."
      },
      {
        jobId: 6,
        title: "DevOps Engineer",
        description:
          "Implement and manage CI/CD pipelines and infrastructure."
      }
    ]
  }
};
