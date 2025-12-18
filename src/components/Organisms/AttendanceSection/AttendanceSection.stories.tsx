import type { Meta, StoryObj } from '@storybook/react';
import AttendanceSection from './AttendanceSection';
import AttendanceImage from '../../../assets/attendancebanner.png';

const meta: Meta<typeof AttendanceSection> = {
  title: 'Organisms/AttendanceSection',
  component: AttendanceSection,
  tags: ['autodocs'],
  argTypes: {
    title: { control: { type: 'text' } },
    description: { control: { type: 'text' } },
    features: { control: { type: 'object' } },
    image: { control: { type: 'text' } },
  },
};

export default meta;
type Story = StoryObj<typeof AttendanceSection>;

export const Default: Story = {
  args: {
    title: 'Optimize Your Time and Attendance',
    description:
      'Spend less time tracking time and days off. Zoho People time and attendance system lets you focus on employee productivity while accurately tracking work hours and providing error-free reporting.',
    features: [
      'Track Attendance with ease',
      'Schedule shifts effortlessly',
      'Track Days off efficiently',
      'Convert Time to Timesheets',
    ],
    image: AttendanceImage,
  },
};
