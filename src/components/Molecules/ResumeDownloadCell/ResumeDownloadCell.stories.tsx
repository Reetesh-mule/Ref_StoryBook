import type { Meta, StoryObj } from '@storybook/react';
import ResumeDownloadCell from './ResumeDownloadCell';

const meta: Meta<typeof ResumeDownloadCell> = {
  title: 'Molecules/ResumeDownloadCell',
  component: ResumeDownloadCell,
  tags: ['autodocs'],
  argTypes: {
    url: {
      control: 'text',
      description: 'Resume download URL',
    },
    label: {
      control: 'text',
      description: 'Button label',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable download button',
    },
    target: {
      control: 'radio',
      options: ['_blank', '_self'],
      description: 'Where the link should open',
    },
  },
};

export default meta;

type Story = StoryObj<typeof ResumeDownloadCell>;

export const Playground: Story = {
  args: {
    url: 'https://example.com/sample_resume.pdf',
    label: 'Download',
    disabled: false,
    target: '_blank',
  },
};

export const OpenInSameTab: Story = {
  args: {
    url: 'https://example.com/sample_resume.pdf',
    target: '_self',
  },
};

export const Disabled: Story = {
  args: {
    url: 'https://example.com/sample_resume.pdf',
    disabled: true,
  },
};

export const EmptyUrl: Story = {
  args: {
    url: '',
  },
};
