import type { Meta, StoryObj } from "@storybook/react";
import UserMenu from "./UserMenu";

const meta: Meta<typeof UserMenu> = {
  title: "Molecules/UserMenu",
  component: UserMenu,
};

export default meta;
type Story = StoryObj<typeof UserMenu>;

export const Default: Story = {
  args: {
    menu: ["Profile", "Account", "Logout"],
    userShortName : "HK",
    userRole : "Employee",
    userNameStyle : {},
    menuItemStyle : {}
  },
};

export const AdminMenu: Story = {
  args: {
    menu: ["Admin Panel", "Users", "Settings", "Logout"],
  },
};

export const Minimal: Story = {
  args: {
    menu: ["Logout"],
  },
};
