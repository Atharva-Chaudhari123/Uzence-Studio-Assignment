import type { Meta, StoryObj } from '@storybook/react';
import { DataTable, type Column, type DataTableProps } from './Datatable';

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

// Sample data
const sampleUsers: User[] = [
  { id: 1, name: 'Atharva', email: 'atharva@mail.com', age: 22 },
  { id: 2, name: 'Riya', email: 'riya@mail.com', age: 25 },
  { id: 3, name: 'Arjun', email: 'arjun@mail.com', age: 28 },
];

// Columns
const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
];

// Meta configuration
const meta: Meta<DataTableProps<User>> = {
  title: 'Components/DataTable',
  component: DataTable,
  tags: ['autodocs'],
  argTypes: {
    loading: { control: 'boolean' },
    selectable: { control: 'boolean' },
    data: { control: 'object' },
    columns: { control: 'object' },
  },
};

export default meta;
type Story = StoryObj<DataTableProps<User>>;

// -----------------> Stories 

// Default table
export const Default: Story = {
  args: {
    data: sampleUsers,
    columns,
    loading: false,
    selectable: false,
  },
  render: (args) => <DataTable<User> {...args} />,
};

// Loading state
export const Loading: Story = {
  args: {
    data: [],
    columns,
    loading: true,
    selectable: false,
  },
  render: (args) => <DataTable<User> {...args} />,
};

// Empty table
export const Empty: Story = {
  args: {
    data: [],
    columns,
    loading: false,
    selectable: false,
  },
  render: (args) => <DataTable<User> {...args} />,
};

// Selectable rows
export const Selectable: Story = {
  args: {
    data: sampleUsers,
    columns,
    loading: false,
    selectable: true,
    onRowSelect: (rows: User[]) => console.log('Selected Rows:', rows),
  },
  render: (args) => <DataTable<User> {...args} />,
};

// Large dataset
export const LargeData: Story = {
  args: {
    data: Array.from({ length: 50 }, (_, i) => ({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@mail.com`,
      age: 20 + (i % 30),
    })),
    columns,
    loading: false,
    selectable: true,
  },
  render: (args) => <DataTable<User> {...args} />,
};
