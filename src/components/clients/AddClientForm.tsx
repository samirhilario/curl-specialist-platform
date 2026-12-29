
"use client"

import { useState } from "react"
import type { Client } from "@/types/client"
import { supabase } from "@/lib/supabase"
import FormField from "@/components/forms/FormField"

type AddClientFormProps = {
  onAddClient: (client: Client) => void
}

const initialForm = {
  name: "",
  date_of_birth: "",
  phone: "",
  home_phone: "",
  work_phone: "",
  email: "",
  address: "",
  city: "",
  state: "",
  zip_code: "",
  occupation: "",
  employer: "",
  preferred_appointment_day: "",
  preferred_appointment_time: "",
  allergies: "",
  referred_by: "",
  client_remarks: "",
  curl_type: "",
  porosity: "",
  notes: "",
}

export default function AddClientForm({
  onAddClient,
}: AddClientFormProps) {
  const [form, setForm] = useState(initialForm)
  const [isOpen, setIsOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  function updateField(
    field: keyof typeof initialForm,
    value: string
  ) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }))
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (isSaving) {
      return
    }

    setError("")
    setSuccess("")

    if (!form.name.trim()) {
      setError("Client name is required.")
      return
    }

    setIsSaving(true)

    try {
      const { data, error: insertError } = await supabase
        .from("clients")
        .insert({
          name: form.name.trim(),
          date_of_birth: form.date_of_birth || null,
          phone: form.phone.trim() || null,
          home_phone: form.home_phone.trim() || null,
          work_phone: form.work_phone.trim() || null,
          email: form.email.trim() || null,
          address: form.address.trim() || null,
          city: form.city.trim() || null,
          state: form.state.trim() || null,
          zip_code: form.zip_code.trim() || null,
          occupation: form.occupation.trim() || null,
          employer: form.employer.trim() || null,
          preferred_appointment_day:
            form.preferred_appointment_day || null,
          preferred_appointment_time:
            form.preferred_appointment_time || null,
          allergies: form.allergies.trim() || null,
          referred_by: form.referred_by.trim() || null,
          client_remarks: form.client_remarks.trim() || null,
          curl_type: form.curl_type.trim() || null,
          porosity: form.porosity.trim() || null,
          notes: form.notes.trim() || null,
        })
        .select()
        .single()

      if (insertError || !data) {
        console.error(insertError)
        setError("Failed to create client.")
        return
      }

      onAddClient(data)

      setForm(initialForm)
      setSuccess("Client added successfully.")
      setIsOpen(false)
    } catch (unexpectedError) {
      console.error(unexpectedError)
      setError("An unexpected error occurred.")
    } finally {
      setIsSaving(false)
    }
  }

  const sectionClass =
    "rounded-xl border border-zinc-300 bg-white p-4"

  const headingClass =
    "cursor-pointer font-semibold text-zinc-900"

  const textareaClass =
    "mt-2 min-h-24 w-full rounded-lg border border-zinc-400 bg-white p-3 text-zinc-900 placeholder:text-zinc-600 focus:ring-2 focus:ring-zinc-300"

  return (
    <div className="mb-6 rounded-xl bg-white p-6 shadow">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-zinc-900">
            Add New Client
          </h2>

          <p className="mt-1 text-sm text-zinc-600">
            Create a new client consultation profile.
          </p>
        </div>

        <button
          type="button"
          disabled={isSaving}
          onClick={() => {
            setIsOpen(!isOpen)
            setError("")
            setSuccess("")
          }}
          className="rounded-lg bg-zinc-950 px-4 py-2 font-medium text-white hover:bg-zinc-800 disabled:opacity-50"
        >
          {isOpen ? "Close Form" : "+ Add Client"}
        </button>
      </div>

      {success && (
        <p
          role="status"
          className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-800"
        >
          {success}
        </p>
      )}

      {isOpen && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-4"
        >
          <p className="text-sm text-zinc-600">
            Only the client's name is required.
          </p>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          {/* Personal Information */}

          <section className={sectionClass}>
            <h3 className="font-semibold text-zinc-900">
              Personal Information
            </h3>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <FormField
                label="Full Name"
                value={form.name}
                onChange={(value) =>
                  updateField("name", value)
                }
                placeholder="Maria Johnson"
                required
              />

              <FormField
                label="Date of Birth"
                type="date"
                value={form.date_of_birth}
                onChange={(value) =>
                  updateField("date_of_birth", value)
                }
              />
            </div>
          </section>

          {/* Contact Information */}

          <details open className={sectionClass}>
            <summary className={headingClass}>
              Contact Information
            </summary>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <FormField
                label="Cell Phone"
                type="tel"
                value={form.phone}
                onChange={(value) =>
                  updateField("phone", value)
                }
                placeholder="803-555-0142"
              />

              <FormField
                label="Email"
                type="email"
                value={form.email}
                onChange={(value) =>
                  updateField("email", value)
                }
                placeholder="client@example.com"
              />

              <FormField
                label="Home Phone"
                type="tel"
                value={form.home_phone}
                onChange={(value) =>
                  updateField("home_phone", value)
                }
              />

              <FormField
                label="Work Phone"
                type="tel"
                value={form.work_phone}
                onChange={(value) =>
                  updateField("work_phone", value)
                }
              />
            </div>
          </details>

          {/* Address Information */}

          <details className={sectionClass}>
            <summary className={headingClass}>
              Address Information
            </summary>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <FormField
                  label="Street Address"
                  value={form.address}
                  onChange={(value) =>
                    updateField("address", value)
                  }
                />
              </div>

              <FormField
                label="City"
                value={form.city}
                onChange={(value) =>
                  updateField("city", value)
                }
              />

              <FormField
                label="State"
                value={form.state}
                onChange={(value) =>
                  updateField("state", value)
                }
                placeholder="SC"
              />

              <FormField
                label="ZIP Code"
                value={form.zip_code}
                onChange={(value) =>
                  updateField("zip_code", value)
                }
              />
            </div>
          </details>

          {/* Employment Information */}

          <details className={sectionClass}>
            <summary className={headingClass}>
              Employment Information
            </summary>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <FormField
                label="Occupation"
                value={form.occupation}
                onChange={(value) =>
                  updateField("occupation", value)
                }
              />

              <FormField
                label="Employer"
                value={form.employer}
                onChange={(value) =>
                  updateField("employer", value)
                }
              />
            </div>
          </details>

          {/* Appointment Preferences */}

          <details className={sectionClass}>
            <summary className={headingClass}>
              Appointment Preferences
            </summary>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <label
                  htmlFor="preferred-day"
                  className="text-sm font-medium text-zinc-800"
                >
                  Preferred Appointment Day
                </label>

                <select
                  id="preferred-day"
                  value={form.preferred_appointment_day}
                  onChange={(event) =>
                    updateField(
                      "preferred_appointment_day",
                      event.target.value
                    )
                  }
                  className="mt-2 w-full rounded-lg border border-zinc-400 bg-white p-3 text-zinc-900"
                >
                  <option value="">Select a day</option>
                  <option value="Monday">Monday</option>
                  <option value="Tuesday">Tuesday</option>
                  <option value="Wednesday">Wednesday</option>
                  <option value="Thursday">Thursday</option>
                  <option value="Friday">Friday</option>
                  <option value="Saturday">Saturday</option>
                  <option value="Sunday">Sunday</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>

              <FormField
                label="Preferred Appointment Time"
                type="time"
                value={form.preferred_appointment_time}
                onChange={(value) =>
                  updateField(
                    "preferred_appointment_time",
                    value
                  )
                }
              />
            </div>
          </details>

          {/* Consultation Information */}

          <details className={sectionClass}>
            <summary className={headingClass}>
              Consultation Information
            </summary>

            <div className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="client-allergies"
                  className="text-sm font-medium text-zinc-800"
                >
                  Allergies
                </label>

                <textarea
                  id="client-allergies"
                  value={form.allergies}
                  onChange={(event) =>
                    updateField(
                      "allergies",
                      event.target.value
                    )
                  }
                  placeholder="Known allergies or sensitivities..."
                  className={textareaClass}
                />
              </div>

              <FormField
                label="Referred By"
                value={form.referred_by}
                onChange={(value) =>
                  updateField("referred_by", value)
                }
                placeholder="Friend, Instagram, existing client..."
              />

              <div>
                <label
                  htmlFor="client-remarks"
                  className="text-sm font-medium text-zinc-800"
                >
                  Client Remarks
                </label>

                <textarea
                  id="client-remarks"
                  value={form.client_remarks}
                  onChange={(event) =>
                    updateField(
                      "client_remarks",
                      event.target.value
                    )
                  }
                  placeholder="Client concerns, requests, or preferences..."
                  className={textareaClass}
                />
              </div>
            </div>
          </details>

          {/* Hair Profile */}

          <details className={sectionClass}>
            <summary className={headingClass}>
              Hair Profile
            </summary>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <FormField
                label="Curl Type"
                value={form.curl_type}
                onChange={(value) =>
                  updateField("curl_type", value)
                }
                placeholder="3A, 3B, 4C..."
              />

              <FormField
                label="Porosity"
                value={form.porosity}
                onChange={(value) =>
                  updateField("porosity", value)
                }
                placeholder="Low, Medium, High"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="stylist-notes"
                className="text-sm font-medium text-zinc-800"
              >
                Stylist Notes
              </label>

              <textarea
                id="stylist-notes"
                value={form.notes}
                onChange={(event) =>
                  updateField("notes", event.target.value)
                }
                placeholder="Add stylist observations..."
                className={textareaClass}
              />
            </div>
          </details>

          {/* Form Actions */}

          <div className="flex flex-wrap justify-end gap-3 border-t border-zinc-200 pt-4">
            <button
              type="button"
              disabled={isSaving}
              onClick={() => {
                setIsOpen(false)
                setError("")
              }}
              className="rounded-lg border border-zinc-400 bg-white px-4 py-2 font-medium text-zinc-900 hover:bg-zinc-100 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="rounded-lg bg-zinc-950 px-5 py-2 font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSaving ? "Saving Client..." : "Save Client"}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}