
"use client"

import HairAssessmentManager from "@/components/assessments/HairAssessmentManager"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { Client } from "@/types/client"
import { supabase } from "@/lib/supabase"

import ClientPersonalInfo, {
  type PersonalInfoForm,
} from "./ClientPersonalInfo"

import ClientHairProfile, {
  type HairProfileForm,
} from "./ClientHairProfile"

import ClientProducts, {
  type ClientProduct,
} from "./ClientProducts"

import ClientNotes from "./ClientNotes"

type ClientProfileManagerProps = {
  initialClient: Client
  initialProducts: ClientProduct[]
}

type ClientProfileForm =
  PersonalInfoForm &
  HairProfileForm & {
    notes: string
  }

type ProfileTab =
  | "personal"
  | "hair"
  | "products"
  | "notes"

const tabs: {
  id: ProfileTab
  label: string
}[] = [
  {
    id: "personal",
    label: "Personal Information",
  },
  {
    id: "hair",
    label: "Hair Profile",
  },
  {
    id: "products",
    label: "Products",
  },
  {
    id: "notes",
    label: "Notes",
  },
]

export default function ClientProfileManager({
  initialClient,
  initialProducts,
}: ClientProfileManagerProps) {
  const router = useRouter()

  const [activeTab, setActiveTab] =
    useState<ProfileTab>("personal")

  const [form, setForm] =
    useState<ClientProfileForm>({
      name: initialClient.name,
      date_of_birth:
        initialClient.date_of_birth ?? "",
      phone: initialClient.phone ?? "",
      email: initialClient.email ?? "",
      home_phone: initialClient.home_phone ?? "",
      work_phone: initialClient.work_phone ?? "",
      address: initialClient.address ?? "",
      city: initialClient.city ?? "",
      state: initialClient.state ?? "",
      zip_code: initialClient.zip_code ?? "",
      occupation: initialClient.occupation ?? "",
      employer: initialClient.employer ?? "",
      preferred_appointment_day:
        initialClient.preferred_appointment_day ?? "",
      preferred_appointment_time:
        initialClient.preferred_appointment_time ?? "",
      allergies: initialClient.allergies ?? "",
      referred_by: initialClient.referred_by ?? "",
      client_remarks:
        initialClient.client_remarks ?? "",
      curl_type: initialClient.curl_type ?? "",
      porosity: initialClient.porosity ?? "",
      notes: initialClient.notes ?? "",
    })

  const [savedForm, setSavedForm] = useState(form)

  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState("")
  const [saveError, setSaveError] = useState("")

  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteMessage, setDeleteMessage] = useState("")

  const hasUnsavedChanges = (
    Object.keys(form) as (keyof ClientProfileForm)[]
  ).some((field) => form[field] !== savedForm[field])

  const initials = form.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("")

  function updateField(
    field: keyof ClientProfileForm,
    value: string
  ) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }))

    setSaveMessage("")
    setSaveError("")
  }

  async function handleSaveClient() {
    if (isSaving || isDeleting) {
      return
    }

    setSaveMessage("")
    setSaveError("")

    if (!form.name.trim()) {
      setSaveError("Client name is required.")
      setActiveTab("personal")
      return
    }

    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        form.email.trim()
      )
    ) {
      setSaveError("Please enter a valid email address.")
      setActiveTab("personal")
      return
    }

    setIsSaving(true)

    try {
      const { data, error } = await supabase
        .from("clients")
        .update({
          name: form.name.trim(),
          date_of_birth: form.date_of_birth || null,
          phone: form.phone.trim() || null,
          email: form.email.trim() || null,
          home_phone: form.home_phone.trim() || null,
          work_phone: form.work_phone.trim() || null,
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
          client_remarks:
            form.client_remarks.trim() || null,
          curl_type: form.curl_type.trim() || null,
          porosity: form.porosity.trim() || null,
          notes: form.notes.trim() || null,
        })
        .eq("id", initialClient.id)
        .select("id")
        .single()

      if (error || !data) {
        console.error(error)
        setSaveError("Failed to save client information.")
        return
      }

      setSavedForm({ ...form })
      setSaveMessage("Client information saved successfully.")
    } catch (unexpectedError) {
      console.error(unexpectedError)
      setSaveError("An unexpected error occurred.")
    } finally {
      setIsSaving(false)
    }
  }

  function handleDiscardChanges() {
    const confirmed = window.confirm(
      "Discard all unsaved profile changes?"
    )

    if (!confirmed) {
      return
    }

    setForm({ ...savedForm })
    setSaveMessage("")
    setSaveError("")
  }

  async function handleDeleteClient() {
    if (isDeleting || isSaving) {
      return
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete ${savedForm.name}? This action cannot be undone.`
    )

    if (!confirmed) {
      return
    }

    setIsDeleting(true)
    setDeleteMessage("")

    try {
      const { data, error } = await supabase
        .from("clients")
        .delete()
        .eq("id", initialClient.id)
        .select("id")
        .single()

      if (error || !data) {
        console.error(error)
        setDeleteMessage("Failed to delete client.")
        return
      }

      router.push("/dashboard/clients")
      router.refresh()
    } catch (unexpectedError) {
      console.error(unexpectedError)
      setDeleteMessage("An unexpected error occurred.")
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">

      {/* Back Navigation */}

      <Link
        href="/dashboard/clients"
        onClick={(event) => {
          if (isSaving || isDeleting) {
            event.preventDefault()
            return
          }

          if (
            hasUnsavedChanges &&
            !window.confirm(
              "You have unsaved profile changes. Leave without saving?"
            )
          ) {
            event.preventDefault()
          }
        }}
        className="inline-flex items-center text-sm font-medium text-zinc-700 hover:text-zinc-950"
      >
        ← Back to Clients
      </Link>

      {/* Client Header */}

      <section className="rounded-xl bg-white p-6 shadow">
        <div className="flex flex-wrap items-center gap-5">

          {/* Temporary Profile Avatar */}

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-2xl font-semibold text-white">
            {initials || "?"}
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="break-words text-3xl font-bold text-zinc-950">
              {form.name || "Unnamed Client"}
            </h1>

            <p className="mt-1 text-zinc-700">
              {form.phone || "No phone number provided"}
            </p>

            {form.email && (
              <p className="break-words text-sm text-zinc-600">
                {form.email}
              </p>
            )}

            <p className="mt-2 text-sm text-zinc-600">
              Client since{" "}
              {new Date(
                initialClient.created_at
              ).toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>

          {hasUnsavedChanges && (
            <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800">
              Unsaved changes
            </span>
          )}
        </div>
      </section>

      {/* Profile Navigation */}

      <nav
        aria-label="Client profile sections"
        className="flex flex-wrap gap-2 rounded-xl bg-white p-2 shadow"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-zinc-950 text-white"
                : "text-zinc-700 hover:bg-zinc-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Client Profile Sections */}

      <fieldset
        disabled={isSaving || isDeleting}
        className="min-w-0 space-y-6 disabled:opacity-70"
      >
        {activeTab === "personal" && (
          <ClientPersonalInfo
            form={form}
            onChange={updateField}
          />
        )}

        {activeTab === "hair" && (
          <div className="space-y-6">
            <ClientHairProfile
              form={form}
              onChange={updateField}
            />

          <HairAssessmentManager
            clientId={initialClient.id}
            />
          </div>
        )}

        {/* Keep Products mounted when switching tabs */}

        <div hidden={activeTab !== "products"}>
          <ClientProducts
            key={initialClient.id}
            clientId={initialClient.id}
            initialProducts={initialProducts}
          />
        </div>

        {activeTab === "notes" && (
          <ClientNotes
            notes={form.notes}
            onChange={(value) =>
              updateField("notes", value)
            }
          />
        )}
      </fieldset>

      {/* Save Feedback */}

      {saveMessage && (
        <p
          role="status"
          className="rounded-lg bg-green-50 p-4 text-sm font-medium text-green-800"
        >
          {saveMessage}
        </p>
      )}

      {saveError && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-4 text-sm font-medium text-red-700"
        >
          {saveError}
        </p>
      )}

      {/* Save Controls */}

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-5 shadow">
        <div>
          <p className="font-medium text-zinc-900">
            {hasUnsavedChanges
              ? "You have unsaved changes"
              : "All profile changes saved"}
          </p>

          <p className="mt-1 text-sm text-zinc-600">
            Product additions and removals save separately.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDiscardChanges}
            disabled={
              !hasUnsavedChanges ||
              isSaving ||
              isDeleting
            }
            className="rounded-lg border border-zinc-400 bg-white px-4 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Discard Changes
          </button>

          <button
            type="button"
            onClick={handleSaveClient}
            disabled={
              !hasUnsavedChanges ||
              isSaving ||
              isDeleting
            }
            className="rounded-lg bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </section>

      {/* Delete Client */}

      <section className="rounded-xl border border-red-200 bg-white p-6 shadow">
        <h2 className="text-lg font-semibold text-red-700">
          Danger Zone
        </h2>

        <p className="mt-2 text-sm text-zinc-700">
          Permanently delete this client and their
          associated product records.
          This action cannot be undone.
        </p>

        {deleteMessage && (
          <p
            role="alert"
            className="mt-3 text-sm text-red-700"
          >
            {deleteMessage}
          </p>
        )}

        <button
          type="button"
          onClick={handleDeleteClient}
          disabled={isDeleting || isSaving}
          className="mt-4 rounded-lg bg-red-700 px-4 py-3 text-sm font-medium text-white hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isDeleting ? "Deleting..." : "Delete Client"}
        </button>
      </section>
    </div>
  )
}
