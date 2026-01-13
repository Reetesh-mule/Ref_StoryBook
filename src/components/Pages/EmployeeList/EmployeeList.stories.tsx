import type { Meta, StoryObj } from "@storybook/react-vite";
import EmployeeList from "./EmployeeList";
import type { Employee } from "../../Organisms/EmployeeTable/EmployeeTable";

const employees: Employee[] = [
  { id: 1, name: "John Doe", designation: "Developer" },
  { id: 2, name: "Sarah Smith", designation: "Designer" },
  { id: 3, name: "David Johnson", designation: "HR Manager" },
];

const meta: Meta<typeof EmployeeList> = {
  title: "Pages/EmployeeList",
  component: EmployeeList,
  tags: ["autodocs"],
};

export default meta;

/* Desktop View */
export const Desktop: StoryObj<typeof EmployeeList> = {
  args: {
    employees,
  },
  parameters: {
    viewport: {
      defaultViewport: "desktop",
    },
  },
};

/* Mobile View */
export const Mobile: StoryObj<typeof EmployeeList> = {
  args: {
    employees,
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};
