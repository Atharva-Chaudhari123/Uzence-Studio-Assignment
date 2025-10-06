import React from 'react';

export interface InputBoxProps {
    type?: string;
    placeholder?: string;
    value?: string;
    onchange?: React.ChangeEventHandler<HTMLInputElement>;
    className?: string;
    style?: React.CSSProperties;
    disabled?: boolean;
    readonly?: boolean;
    id?: string;
    name?: string;
    autoFocus?: boolean;
    autoComplete?: string;
    maxLength?: number;
    minLength?: number;
    pattern?: string;
    required?: boolean;

    helperText?: string;
    errorMessage?: string;
    label?: string;
    invalid?: boolean;
    varient?: 'outlined' | 'filled' | 'standard';
    size?: 'sm' | 'md' | 'lg';
    theme?: 'light' | 'dark';
}

const varientStyles = {
    outlined: 'border rounded-md focus:outline-none focus:ring-2 focus:border-blue-500',
    filled: 'border border-transparent rounded-md focus:outline-none focus:ring-2 focus:border-blue-500',
    standard: 'border-b focus:outline-none focus:ring-0 focus:border-blue-500',
};

const sizeStyles = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-3 py-2 text-base',
    lg: 'px-4 py-3 text-lg',
};

const themeStyles = {
    light: {
        input: 'bg-white text-gray-800 placeholder-gray-400 border-gray-300 focus:ring-blue-500',
        helperText: 'text-gray-400',
        errorText: 'text-red-500',
        label: 'text-gray-700',
    },
    dark: {
        input: 'bg-gray-800 text-gray-100 placeholder-gray-400 border-gray-600 focus:ring-blue-400',
        helperText: 'text-gray-500',
        errorText: 'text-red-400',
        label: 'text-gray-800',
    },
};

export function InputBox(props: InputBoxProps) {
    const theme = props.theme || 'light';

    return (
        <div className="w-full">
            {props.label && (
                <label
                    className={`block text-sm font-medium mb-1 ${themeStyles[theme].label}`}
                    htmlFor={props.id}
                >
                    {props.label}
                </label>
            )}
            <input
                type={props.type || 'text'}
                placeholder={props.placeholder || ''}
                value={props.value}
                onChange={props.onchange}
                style={props.style}
                disabled={props.disabled || false}
                readOnly={props.readonly || false}
                id={props.id}
                name={props.name}
                autoFocus={props.autoFocus || false}
                autoComplete={props.autoComplete || 'off'}
                maxLength={props.maxLength}
                minLength={props.minLength}
                pattern={props.pattern}
                required={props.required || false}
                className={`w-full transition rounded-md
                    ${sizeStyles[props.size || 'md']}
                    ${varientStyles[props.varient || 'outlined']}
                    ${themeStyles[theme].input}
                    ${props.disabled ? 'opacity-50 cursor-not-allowed' : ''}
                    ${props.invalid ? `border-red-500 text-red-600` : ''}
                    ${props.className || ''}
                `}
            />
            {props.helperText && !props.invalid && (
                <p className={`text-sm font-semibold ${themeStyles[theme].helperText}`}>
                    {props.helperText}
                </p>
            )}
            {props.invalid && props.errorMessage && (
                <p className={`text-sm font-semibold ${themeStyles[theme].errorText}`}>
                    {props.errorMessage}
                </p>
            )}
        </div>
    );
}
