
"use client"

import { useId } from "react"

export type SelectOption<T extends string = string> = {
  label: string
  value: T
}

type FormSelectProps<T extends string> = {
  label: string
  value: T | ""
  options: readonly SelectOption<T>[]
  onChange: (value: T | "") => void
  placeholder?: string
  required?: boolean
  disabled?: boolean
}

export default function FormSelect<T extends string>({
  label,
  value,
  options,
  onChange,
  placeholder = "Select an option",
  required = false,
  disabled = false,
}: FormSelectProps<T>) {
  const id = useId()

  return (
    <div>
      <label
        htmlFor={id}
        className="text-sm font-medium text-zinc-800"
      >
        {label}

        {required && (
          <span className="ml-1 text-red-600">*</span>
        )}
      </label>

      <select
        id={id}
        value={value}
        required={required}
        disabled={disabled}
        onChange={(event) => {
          const selectedValue = event.target.value

          if (selectedValue === "") {
            onChange("")
            return
          }

          const selectedOption = options.find(
            (option) => option.value === selectedValue
          )

          if (selectedOption) {
            onChange(selectedOption.value)
          }
        }}
        className="mt-2 w-full rounded-lg border border-zinc-400 bg-white p-3 text-zinc-900 focus:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-300 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="">
          {placeholder}
        </option>

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
