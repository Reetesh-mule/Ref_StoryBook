import type { Meta, StoryObj } from "@storybook/react-vite";
import EmployeeList from "./EmployeeList";

const rows = [
  { id: 1, employeeId: "", employeeName: "John Doe", designation: "Developer", isActive : true },
  { id: 2, employeeId: "", employeeName: "Sarah Smith", designation: "Designer", isActive : true },
  { id: 3, employeeId: "", employeeName: "David Johnson", designation: "HR Manager", isActive : true },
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
    rows,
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
    rows,
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};

export const EmployeeTable: StoryObj<typeof EmployeeList> = {
  args: {
    rows:
          [
            {
              id : 1,
              employeeId : "755",
              employeeName : "Chandrashekhar Patle",
              designation : "Full stack developer intern",
              isActive : true,
              action : "Edit-View-Delete",
            },
            {
              id : 2,
              employeeId : "454",
              employeeName : "Vishal Mane",
              designation : "Senior Full stack developer ",
              action : "Edit-View-Delete",
              isActive : true,
            }
          ]
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};
