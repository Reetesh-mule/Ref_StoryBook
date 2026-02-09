import type { Meta, StoryObj } from '@storybook/react';
import type { GridColDef } from '@mui/x-data-grid';
import ReusableDataGrid from './Table';
import LinkButton from '../../Molecules/LinkButton/LinkButton';
// import ResumeDownloadCell from '../../Molecules/ResumeDownloadCell/ResumeDownloadCell';

const meta: Meta<typeof ReusableDataGrid> = {
  title: 'Organisms/ReusableDataGrid',
  component: ReusableDataGrid,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof ReusableDataGrid>;

const columns: GridColDef[] = [
  { field: 'job_position', headerName: 'Job Position', width: 250 },
  { field: 'name', headerName: 'Name', width: 250 },
  { field: 'email', headerName: 'Email', width: 250 },
  { field: 'applied_date', headerName: 'Applied Date', width: 250 },
  { field: 'phone', headerName: 'Phone', width: 250 },
  {field: 'resume', headerName: 'Resume',width: 250, renderCell: (params) => <LinkButton href={params.value} label="Download Resume"/>,},
];

const rows = [
  {
    id: 1,
    job_position: 'Frontend Developer',
    name: 'John Doe',
    email: 'john@example.com',
    applied_date: '01-12-25',
    phone: '1234567890',
    resume: 'https://example.com/john_resume.pdf',
  },
  {
    id: 2,
    job_position: 'Backend Developer',
    name: 'Jane Smith',
    email: 'jane@example.com',
    applied_date: '01-12-25',
    phone: '9087654321',
    resume: 'https://example.com/jane_resume.pdf',
  },
];

export const Default: Story = {
  args: {
    rows,
    columns,
    pageSize: 5,
    headerStyle : {
      position : "relative"
    },
    tableStyle : {
       position : "relative"
    },
    bodyStyle : {
       position : "relative"
    }
  },
};

export const Loading: Story = {
  args: {
    rows: [],
    columns,
    loading: true,
  },
};

export const WithCheckboxSelection: Story = {
  args: {
    rows,
    columns,
    pageSize: 5,
    checkboxSelection: true,
  },
};
