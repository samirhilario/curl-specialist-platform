
"use client"

import { useId } from "react"

type ClientNotesProps = {
  notes: string
  onChange: (value: string) => void
}

export default function ClientNotes({
  notes,
  onChange,
}: ClientNotesProps) {
  const id = useId()

  return (
    <section className="rounded-xl bg-white p-6 shadow">
      <h2 className="text-lg font-semibold text-zinc-900">
        Stylist Notes
      </h2>

      <p className="mt-1 text-sm text-zinc-600">
        Record observations, preferences, and important
        information about this client.
      </p>

      <div className="mt-6">
        <label
          htmlFor={id}
          className="text-sm font-medium text-zinc-800"
        >
          Client Notes
        </label>

        <textarea
          id={id}
          value={notes}
          onChange={(event) =>
            onChange(event.target.value)
          }
          placeholder="Enter stylist observations, hair care recommendations, client preferences, or other important information..."
          rows={10}
          className="mt-2 w-full resize-y rounded-lg border border-zinc-400 bg-white p-4 text-zinc-900 placeholder:text-zinc-600 focus:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-300"
        />

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-zinc-600">
            Remember to save your changes.
          </p>

          <span className="text-xs text-zinc-600">
            {notes.length} characters
          </span>
        </div>
      </div>
    </section>
  )
}
