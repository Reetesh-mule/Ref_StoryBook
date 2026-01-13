import type { Meta, StoryObj } from "@storybook/react";
import EmployeeCard from "./EmployeeCard";

const meta: Meta<typeof EmployeeCard> = {
  title: "Molecules/EmployeeCard",
  component: EmployeeCard,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof EmployeeCard>;

export const Default: Story = {
  args: {
    CardSx : {},
    id: "121",
    headingSx:{},
    name: "Harshal Khairnar",
    nameSx: {},
    role: "Full Stack Developer Intern",
    roleSx:{},
    isActive: true,
   
    actionsRowSx:{},
    iconButtonSx:{},

    onDelete : ()=>{},
    onEdit : ()=>{},
    onView : ()=>{},
  },
};

export const Inactive: Story = {
  args: {
    CardSx : {},
    id: "121",
    headingSx:{},
    name: "Harshal Khairnar",
    nameSx: {},
    role: "Full Stack Developer Intern",
    roleSx:{},
    isActive: true,
    actionsRowSx:{},
    iconButtonSx:{},

    onAdd : ()=>{},
    onEdit : ()=>{},
    onView : ()=>{},
  },
};
