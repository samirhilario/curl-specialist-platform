
"use client"

import FormField from "@/components/forms/FormField"

export type HairProfileForm = {
  curl_type: string
  porosity: string
}

type ClientHairProfileProps = {
  form: HairProfileForm
  onChange: (
    field: keyof HairProfileForm,
    value: string
  ) => void
}

export default function ClientHairProfile({
  form,
  onChange,
}: ClientHairProfileProps) {
  return (
    <section className="rounded-xl bg-white p-6 shadow">
      <h2 className="text-lg font-semibold text-zinc-900">
        Hair Profile
      </h2>

      <p className="mt-1 text-sm text-zinc-600">
        Manage the client's hair characteristics.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <FormField
          label="Curl Type"
          value={form.curl_type}
          onChange={(value) =>
            onChange("curl_type", value)
          }
          placeholder="3A, 3B, 4C..."
        />

        <FormField
          label="Porosity"
          value={form.porosity}
          onChange={(value) =>
            onChange("porosity", value)
          }
          placeholder="Low, Medium, High"
        />
      </div>
    </section>
  )
}
