"use client"

import { useId } from "react"

type FormFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  type?: "text" | "email" | "tel" | "date" | "time"
  required?: boolean
}

export default function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: FormFieldProps) {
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

      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full rounded-lg border border-zinc-400 bg-white p-3 text-zinc-900 placeholder:text-zinc-600 focus:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-300"
      />
    </div>
  )
}