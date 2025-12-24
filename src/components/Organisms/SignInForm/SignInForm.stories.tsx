import type { Meta, StoryObj } from '@storybook/react';
import { SignInForm } from './SignInForm';

const meta: Meta<typeof SignInForm> = {
  title: 'Organisms/SignInForm',
  component: SignInForm,
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SignInForm>;

export const Default: Story = {
  args: {
    onSubmit: (values) => console.log(values),
  },
};

export const Loading: Story = {
  args: {
    loading: true,
    onSubmit: () => {},
  },
};
