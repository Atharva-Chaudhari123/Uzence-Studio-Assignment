import './App.css';
import { useState } from 'react';
import { DataTable, type Column } from './components/DataTable/Datatable';
import { InputBox } from './components/InputBox/InputBox';

function App() {
  const [value, setValue] = useState("");
  const [theme, setTheme] = useState<'light' | 'dark'>('dark'); // Toggle theme

  interface User {
    id: number;
    name: string;
    email: string;
    age: number;
  }

  const users: User[] = [
    { id: 1, name: 'Atharva', email: 'atharva@mail.com', age: 22 },
    { id: 2, name: 'Riya', email: 'riya@mail.com', age: 25 },
    { id: 3, name: 'Arjun', email: 'arjun@mail.com', age: 28 },
  ];

  const columns: Column<User>[] = [
    { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
    { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
    { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
  ];

  return (
    <div className={`min-h-screen p-6 ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-5xl mx-auto space-y-10">

        {/* Header */}
        <header className={`text-center mb-6 ${theme === 'dark' ? 'text-gray-100' : 'text-gray-800'}`}>
          <h1 className="text-4xl font-bold">User Management</h1>
          <p className="mt-2 text-gray-400">Add or view users interactively below</p>
          {/* Theme toggle */}
          <button
            className="mt-4 px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            Toggle Theme
          </button>
        </header>

        {/* Input Box Card */}
        <div className={`bg-white p-6 rounded-xl shadow-lg transform transition duration-300 hover:scale-[1.02] ${ theme === 'dark' ? 'bg-gray-800' : 'bg-white' }`}>
          <InputBox
            label='Name'
            placeholder='Enter your name'
            varient='outlined'
            size='md'
            helperText='Type your name here'
            onchange={(e) => { setValue(e.target.value) }}
            value={value}
            theme={theme}
          />
        </div>

        {/* Data Table Card */}
        <div className="bg-white  p-6 rounded-xl shadow-lg transform transition duration-300 hover:scale-[1.02]">
          <h2 className={`text-2xl font-semibold mb-4 ${theme === 'dark' ? 'text-gray-800' : 'text-gray-700'}`}>User List</h2>
          <DataTable
            data={users}
            columns={columns}
            loading={false}
            selectable={true}
            onRowSelect={(selectedRows) => console.log('Selected Rows:', selectedRows)}
            theme={theme}
          />
        </div>

      </div>
    </div>
  );
}

export default App;
