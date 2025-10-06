# InputBox Component

`InputBox` is a flexible, reusable, and customizable React input component that supports multiple variants, sizes, validation states, and light/dark themes. It is designed to simplify form inputs in web applications while providing a polished user experience.

---

## **Features**

* Multiple input **variants**: `outlined`, `filled`, `standard`.
* **Sizes**: `sm`, `md`, `lg`.
* **Validation support** with `invalid` flag and `errorMessage`.
* **Helper text** for additional guidance.
* **Light/Dark theme** support.
* Fully accessible with standard HTML input attributes.
* Smooth **transition animations** for focus and hover states.
* Supports **disabled**, **readonly**, and standard HTML input props.


## **Usage**

```tsx
import React, { useState } from 'react';
import { InputBox } from './components/InputBox/InputBox';

function App() {
  const [name, setName] = useState('');

  return (
    <div className="p-6">
      <InputBox
        label="Name"
        placeholder="Enter your name"
        value={name}
        onchange={(e) => setName(e.target.value)}
        varient="outlined"
        size="md"
        helperText="Type your full name"
        invalid={false}
        errorMessage="Name is required"
        theme="light"
      />
    </div>
  );
}

export default App;
```

---

## **Props**

| Prop           | Type                                         | Default      | Description                                    |
| -------------- | -------------------------------------------- | ------------ | ---------------------------------------------- |
| `type`         | `string`                                     | `'text'`     | Input type (`text`, `email`, `password`, etc.) |
| `placeholder`  | `string`                                     | `''`         | Placeholder text for the input                 |
| `value`        | `string`                                     | `''`         | Input value                                    |
| `onchange`     | `React.ChangeEventHandler<HTMLInputElement>` | -            | Callback fired when input changes              |
| `label`        | `string`                                     | -            | Label displayed above the input                |
| `helperText`   | `string`                                     | -            | Text shown below the input for guidance        |
| `invalid`      | `boolean`                                    | `false`      | Whether the input is invalid                   |
| `errorMessage` | `string`                                     | -            | Error message displayed when `invalid` is true |
| `varient`      | `'outlined' \| 'filled' \| 'standard'`       | `'outlined'` | Input styling variant                          |
| `size`         | `'sm' \| 'md' \| 'lg'`                       | `'md'`       | Size of the input                              |
| `disabled`     | `boolean`                                    | `false`      | Disable the input                              |
| `readonly`     | `boolean`                                    | `false`      | Makes the input read-only                      |
| `theme`        | `'light' \| 'dark'`                          | `'light'`    | Theme of the input box                         |
| `className`    | `string`                                     | -            | Additional CSS classes                         |
| `style`        | `React.CSSProperties`                        | -            | Inline styles                                  |

> **Note:** All standard HTML input attributes (e.g., `id`, `name`, `maxLength`, `autoFocus`) are supported.

---

## **Variants**

* **Outlined**: Border around the input.
* **Filled**: Background filled with subtle color.
* **Standard**: Only bottom border.

---

## **Sizes**

* `sm` – Small input for compact layouts.
* `md` – Default size.
* `lg` – Large input for emphasis or forms with spacing.

---

## **Themes**

* `light` – Standard light UI.
* `dark` – Optimized for dark mode (darker background, lighter text).

```tsx
<InputBox label="Email" theme="dark" />
```

---

## **Validation Example**

```tsx
<InputBox
  label="Email"
  placeholder="Enter your email"
  invalid={true}
  errorMessage="Invalid email address"
/>
```

---

## **Accessibility**

* Proper label binding using `htmlFor` and `id`.
* Supports `disabled` and `readonly` states.
* Smooth focus outlines for better keyboard navigation.

---

## **Animations**

* Focus ring and hover transitions provide visual feedback.
* Subtle animations enhance the input interaction without performance impact.

