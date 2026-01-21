import type { Meta, StoryObj } from "@storybook/react";
import DetailCard from "./DetailCard";
import type { DetailItem } from "./DetailCard.types";
import Button from "../../Atoms/Button/Button";
// import Chip from "@mui/material/Chip"; // optional if you use MUI

const meta: Meta<typeof DetailCard> = {
  title: "Molecules/DetailCard",
  component: DetailCard,
  tags: ["autodocs"],
  argTypes: {
    columns: {
      control: { type: "radio" },
      options: [1, 2, 3],
    },
    variant: {
      control: { type: "radio" },
      options: ["default", "outlined", "elevated"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof DetailCard>;

export const Default: Story = {
  args: {
    title: "User Details",
    items: [
      { label: "Name", value: "Chandra" },
      { label: "Role", value: "Frontend Developer" },
      { label: "Location", value: "India" },
    ],
  },
};

export const PersonalInformation: Story = {
  args: {
    title: "Personal Information",
    items: [
      { label: "Name", value: "Harshal Khairnar" },
      { label: "Email", value: "harshal@gmail.com" },
      { label: "DOB", value: "30/02/2000" },
      { label: "Gender", value: "Male" },
    ],
    
    cardStyle : {
      width : "300px",
      flex: "1 1 300px",
      padding: "20px",
      backgroundColor: "#ffffff",
      border: "1px solid #e0e0e0",
      borderRadius: "12px",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)"
    },
    headerStyle : {
      fontSize: "22px",
      marginBottom: "12px",
      color: "#333",
      borderBottom: "2px solid #f0f2f5",
      paddingBottom: "8px",
    },
    labelStyle : {},
    valueStyle : {},
  },
};

export const TwoColumns: Story = {
  args: {
    title: "Order Summary",
    columns: 2,
    variant: "outlined",
    items: [
      { label: "Order ID", value: "#ORD-1023" },
      { label: "Amount", value: "₹5,200" },
      { label: "Status", value: "Paid" },
      { label: "Payment", value: "UPI" },
    ],
  },
};

export const Elevated: Story = {
  args: {
    title: "System Info",
    variant: "elevated",
    items: [
      { label: "Version", value: "v2.4.1" },
      { label: "Environment", value: "Production" },
      { label: "Region", value: "AP-South-1" },
    ],
  },
};

export const WithHeaderAction: Story = {
  args: {
    title: "Profile",
    items: [
      { label: "Name", value: "Chandra" },
      { label: "Email", value: "chandra@gmail.com" },
    ],
  },
};


const customItems: DetailItem[] = [
  { label: "CPU Usage", value: "72%" },
  { label: "Memory", value: "6.2 GB" },
];

export const CustomRender: Story = {
  args: {
    title: "Server Metrics",
    items: customItems,
    renderItem: (item) => (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "6px 0",
          borderBottom: "1px dashed #eee",
        }}
      >
        <strong>{item.label}</strong>
        <span>{item.value}</span>
      </div>
    ),
  },
};
