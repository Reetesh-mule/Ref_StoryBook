import type { Meta, StoryObj } from '@storybook/react';
import PerformanceManagementSection from './PerformanceManagement';
import performanceImage from '../../../assets/Performance.png';

const meta: Meta<typeof PerformanceManagementSection> = {
  title: 'Pages/PerformanceManagementSection',
  component: PerformanceManagementSection,
  tags: ['autodocs'],
  argTypes: {
    title: { control: { type: 'text' } },
    description: { control: { type: 'text' } },
    features: { control: { type: 'object' } }, 
    image: { control: { type: 'text' } },
  },
};

export default meta;
type Story = StoryObj<typeof PerformanceManagementSection>;

export const Default: Story = {
  args: {
    title: 'Performance Management At Its Best',
    description:
      'Enrich the talent that nurtures your business. Get insight on team and individual performance, skills, and potential, and learn how to improve organizational performance.',
    features: [
      'Flexible goal setting and KRA mapping',
      'Continues review and performance appraisal',
      '360-degree feedback',
      'Analytics to identify performance gaps',
    ],
    image: performanceImage,
  },
};
