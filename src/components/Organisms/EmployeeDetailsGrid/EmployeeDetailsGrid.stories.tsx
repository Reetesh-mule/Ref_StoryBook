import type { Meta, StoryObj } from "@storybook/react";
import EmployeeDetailsGrid from "./EmployeeDetailsGrid";

const meta: Meta<typeof EmployeeDetailsGrid> = {
  title: "Organisms/EmployeeDetailsGrid",
  component: EmployeeDetailsGrid,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof EmployeeDetailsGrid>;

export const Default: Story = {
  args: {
    sections: [
      {
        title: "Personal Information",
        items: [
          { label: "Name", value: "Harshal Khairnar" },
          { label: "Email", value: "harshal@gmail.com" },
          { label: "Location", value: "Pune" },
        ],
      },
      {
        title: "Employment Details",
        items: [
          { label: "Department", value: "IT" },
          { label: "Role", value: "Frontend Developer" },
        ],
      },
      {
        title: "Bank Details",
        items: [
          { label: "Bank", value: "HDFC Bank" },
          { label: "Account No", value: "****5234" },
        ],
      },
    ],
  },
};

export const SingleSection: Story = {
  args: {
    sections: [
      {
        title: "Contact Information",
        items: [
          { label: "Phone", value: "0101010101" },
          { label: "Emergency Contact", value: "0202020202" },
        ],
      },
    ],
  },
};

export const NoSections: Story = {
  args: {
    sections: [],
  },
};
