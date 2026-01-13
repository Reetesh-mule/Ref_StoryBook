import type { Meta, StoryObj } from "@storybook/react";
import DetailCard from "./DetailCard";

const meta: Meta<typeof DetailCard> = {
  title: "Molecules/DetailCard",
  component: DetailCard,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof DetailCard>;

export const PersonalInformation: Story = {
  args: {
    title: "Personal Information",
    items: [
      { label: "Name", value: "Harshal Khairnar" },
      { label: "Email", value: "harshal@gmail.com" },
      { label: "DOB", value: "30/02/2000" },
      { label: "Gender", value: "Male" },
    ],
    
    CardSx : {},
    headerSx : {},
    labelSx : {},
    valueSx : {},
  },
};

