import type { Meta, StoryObj } from '@storybook/react';
import FeatureList from './FeatureList';

const meta: Meta<typeof FeatureList> = {
  title: 'Molecules/FeatureList',
  component: FeatureList,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof FeatureList>;

export const Default: Story = {
  args: {
    items: [
      'Track Attendance with ease',
      'Schedule shifts effortlessly',
      'Track Days off efficiently',
      'Convert Time to Timesheets',
    ],
  },
};
