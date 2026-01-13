import type { Meta, StoryObj } from "@storybook/react-vite";
import EmployeeTable from "./EmployeeTable";
import  type { Employee } from "./EmployeeTable";

const mockRows: Employee[] = [
  { id: 1, name: "John Doe", designation: "Developer" },
  { id: 2, name: "Sarah Smith", designation: "Designer" },
  { id: 3, name: "David Johnson", designation: "HR Manager" },
];

const meta: Meta<typeof EmployeeTable> = {
  title: "Organisms/EmployeeTable",
  component: EmployeeTable,
  tags: ["autodocs"],
};

export default meta;

/* Default Table */
export const Default: StoryObj<typeof EmployeeTable> = {
  args: {
    rows: mockRows,
    showActions: true,

    tableWrapperSx: {},
    tableSx: {},
    thSx:{},
    tdSx: {},
    actionButtonSx: {},
  },
};

/* With Actions */
export const WithActions: StoryObj<typeof EmployeeTable> = {
  args: {
    rows: mockRows,

    tableWrapperSx: {},
    tableSx: {},
    thSx:{},
    tdSx: {},
    actionButtonSx: {},
    
    onEdit: (row) => alert(`Edit ${row.name}`),
    onDelete: (row) => alert(`Delete ${row.name}`),
    onView: (row) => alert(`View ${row.name}`),
  },
};
