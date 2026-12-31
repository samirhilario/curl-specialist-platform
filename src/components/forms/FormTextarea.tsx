
"use client"

import { useId } from "react"

type FormTextareaProps = {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
  required?: boolean
  disabled?: boolean
}

export default function FormTextarea({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
  required = false,
  disabled = false,
}: FormTextareaProps) {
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

      <textarea
        id={id}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        placeholder={placeholder}
        rows={rows}
        required={required}
        disabled={disabled}
        className="mt-2 w-full resize-y rounded-lg border border-zinc-400 bg-white p-3 text-zinc-900 placeholder:text-zinc-600 focus:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-300 disabled:opacity-50"
      />
    </div>
  )
}
