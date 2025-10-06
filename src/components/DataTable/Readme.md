# DataTable Component

`DataTable` is a highly customizable and reusable React component for displaying tabular data with advanced features such as sorting, row selection, loading states, empty states, and light/dark theme support. It is designed for modern web applications and works seamlessly with TypeScript.

---

## **Features**

* **Display tabular data** dynamically.
* **Column sorting** (ascending/descending) for sortable columns.
* **Row selection**: single or multiple selection with checkboxes.
* **Loading state**: shows a spinner when data is being fetched.
* **Empty state**: shows a friendly message when no data is available.
* **Light/Dark theme** support.
* Fully responsive and mobile-friendly.
* Smooth hover and focus animations.
* TypeScript friendly with strong typing for columns and data.

---


## **Usage Example**

```tsx
import React from 'react';
import { DataTable, type Column } from './components/DataTable/Datatable';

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

function App() {
  const handleRowSelect = (selectedRows: User[]) => {
    console.log('Selected Rows:', selectedRows);
  };

  return (
    <div className="p-6">
      <DataTable
        data={users}
        columns={columns}
        loading={false}
        selectable={true}
        onRowSelect={handleRowSelect}
        theme="light"
      />
    </div>
  );
}

export default App;
```

---

## **Props**

| Prop          | Type                          | Default   | Description                                              |
| ------------- | ----------------------------- | --------- | -------------------------------------------------------- |
| `data`        | `T[]`                         | `[]`      | Array of objects to display in the table                 |
| `columns`     | `Column<T>[]`                 | `[]`      | Array defining columns (key, title, dataIndex, sortable) |
| `loading`     | `boolean`                     | `false`   | Show loading spinner when `true`                         |
| `selectable`  | `boolean`                     | `false`   | Enable row selection checkboxes                          |
| `onRowSelect` | `(selectedRows: T[]) => void` | -         | Callback fired when rows are selected                    |
| `theme`       | `'light' \| 'dark'`           | `'light'` | Light or dark theme for the table                        |

---

### **Column Interface**

```ts
export interface Column<T> {
  key: string; // Unique identifier for the column
  title: string; // Column header text
  dataIndex: keyof T; // Key of the data object to display in this column
  sortable?: boolean; // Enable sorting for this column
}
```

---

## **Features in Action**

### Sorting

* Click on column headers to sort ascending/descending.
* Sortable columns display arrows (`▲`, `▼`) indicating direction.

### Row Selection

* Enable `selectable={true}` to show checkboxes.
* Click a row or checkbox to select it.
* Selected rows are returned in `onRowSelect`.

### Loading State

* Set `loading={true}` to show a spinning loader with a message.

### Empty State

* Shows a friendly message if `data` is empty: `"No data available"`.

### Themes

* `light` – default table style.
* `dark` – dark background, lighter text, and hover effects.

```tsx
<DataTable data={users} columns={columns} theme="dark" />
```

### Responsive Design

* Table is horizontally scrollable on smaller screens.
* Works well on mobile and desktop layouts.

---

## **Animations & UX**

* Smooth row hover highlighting.
* Subtle scaling and focus animations on rows and checkboxes.
* Clear visual feedback on selected rows.

