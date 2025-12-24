import type { Meta, StoryObj } from '@storybook/react';
import { FaCheck } from 'react-icons/fa';
import IconText from './IconText';

const meta: Meta<typeof IconText> = {
  title: 'Atoms/IconText',
  component: IconText,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof IconText>;

export const Default: Story = {
  args: {
    icon: <FaCheck />,
    text: 'Track Attendance with ease',
  },
};
