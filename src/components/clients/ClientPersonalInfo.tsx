
"use client"

import FormField from "@/components/forms/FormField"

export type PersonalInfoForm = {
  name: string
  date_of_birth: string
  phone: string
  email: string
  home_phone: string
  work_phone: string
  address: string
  city: string
  state: string
  zip_code: string
  occupation: string
  employer: string
  preferred_appointment_day: string
  preferred_appointment_time: string
  allergies: string
  referred_by: string
  client_remarks: string
}

type ClientPersonalInfoProps = {
  form: PersonalInfoForm
  onChange: (
    field: keyof PersonalInfoForm,
    value: string
  ) => void
}

export default function ClientPersonalInfo({
  form,
  onChange,
}: ClientPersonalInfoProps) {
  const sectionClass =
    "rounded-xl bg-white p-6 shadow"

  const headingClass =
    "text-lg font-semibold text-zinc-900"

  const textareaClass =
    "mt-2 min-h-24 w-full rounded-lg border border-zinc-400 bg-white p-3 text-zinc-900 placeholder:text-zinc-600 focus:ring-2 focus:ring-zinc-300"

  return (
    <div className="space-y-6">
      {/* Personal Information */}

      <section className={sectionClass}>
        <h2 className={headingClass}>
          Personal Information
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <FormField
            label="Full Name"
            value={form.name}
            onChange={(value) =>
              onChange("name", value)
            }
            required
          />

          <FormField
            label="Date of Birth"
            type="date"
            value={form.date_of_birth}
            onChange={(value) =>
              onChange("date_of_birth", value)
            }
          />
        </div>
      </section>

      {/* Contact Information */}

      <section className={sectionClass}>
        <h2 className={headingClass}>
          Contact Information
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <FormField
            label="Cell Phone"
            type="tel"
            value={form.phone}
            onChange={(value) =>
              onChange("phone", value)
            }
            placeholder="803-555-0142"
          />

          <FormField
            label="Email"
            type="email"
            value={form.email}
            onChange={(value) =>
              onChange("email", value)
            }
            placeholder="client@example.com"
          />

          <FormField
            label="Home Phone"
            type="tel"
            value={form.home_phone}
            onChange={(value) =>
              onChange("home_phone", value)
            }
          />

          <FormField
            label="Work Phone"
            type="tel"
            value={form.work_phone}
            onChange={(value) =>
              onChange("work_phone", value)
            }
          />
        </div>
      </section>

      {/* Address Information */}

      <section className={sectionClass}>
        <h2 className={headingClass}>
          Address Information
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <FormField
              label="Street Address"
              value={form.address}
              onChange={(value) =>
                onChange("address", value)
              }
            />
          </div>

          <FormField
            label="City"
            value={form.city}
            onChange={(value) =>
              onChange("city", value)
            }
          />

          <FormField
            label="State"
            value={form.state}
            onChange={(value) =>
              onChange("state", value)
            }
            placeholder="SC"
          />

          <FormField
            label="ZIP Code"
            value={form.zip_code}
            onChange={(value) =>
              onChange("zip_code", value)
            }
          />
        </div>
      </section>

      {/* Employment Information */}

      <section className={sectionClass}>
        <h2 className={headingClass}>
          Employment Information
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <FormField
            label="Occupation"
            value={form.occupation}
            onChange={(value) =>
              onChange("occupation", value)
            }
          />

          <FormField
            label="Employer"
            value={form.employer}
            onChange={(value) =>
              onChange("employer", value)
            }
          />
        </div>
      </section>

      {/* Appointment Preferences */}

      <section className={sectionClass}>
        <h2 className={headingClass}>
          Appointment Preferences
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="profile-preferred-day"
              className="text-sm font-medium text-zinc-800"
            >
              Preferred Appointment Day
            </label>

            <select
              id="profile-preferred-day"
              value={form.preferred_appointment_day}
              onChange={(event) =>
                onChange(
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
              onChange(
                "preferred_appointment_time",
                value
              )
            }
          />
        </div>
      </section>

      {/* Consultation Information */}

      <section className={sectionClass}>
        <h2 className={headingClass}>
          Consultation Information
        </h2>

        <div className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="profile-allergies"
              className="text-sm font-medium text-zinc-800"
            >
              Allergies
            </label>

            <textarea
              id="profile-allergies"
              value={form.allergies}
              onChange={(event) =>
                onChange(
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
              onChange("referred_by", value)
            }
            placeholder="Friend, Instagram, existing client..."
          />

          <div>
            <label
              htmlFor="profile-client-remarks"
              className="text-sm font-medium text-zinc-800"
            >
              Client Remarks
            </label>

            <textarea
              id="profile-client-remarks"
              value={form.client_remarks}
              onChange={(event) =>
                onChange(
                  "client_remarks",
                  event.target.value
                )
              }
              placeholder="Client concerns, requests, or preferences..."
              className={textareaClass}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
