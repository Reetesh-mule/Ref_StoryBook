import type { Meta, StoryObj } from '@storybook/react';
import BirthdayCard from './BirthdayCard';
const meta: Meta<typeof BirthdayCard> = {
    title: 'Molecules/BirthdayCard',
    component: BirthdayCard,
    parameters: {
        layout: 'centered',
    },
    args: {
        name: 'John Doe',
        dob: '1995-12-25',
    },
};

export default meta;
type Story = StoryObj<typeof BirthdayCard>;

export const Default: Story = {};
export const CustomName: Story = {
    args: {
        name: 'Jane Smith',
        dob: '2000-05-14',
    },
};
