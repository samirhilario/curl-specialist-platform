
"use client"

import { useState } from "react"

import type {
  HairAssessmentForm as HairAssessmentFormData,
  HairAssessmentInsert,
} from "@/types/hairAssessment"

import HairAssessmentForm from "./HairAssessmentForm"

import {
  createEmptyAssessmentForm,
  validateAssessmentForm,
  buildAssessmentInsert,
} from "@/utils/hairAssessmentUtils"

type HairAssessmentManagerProps = {
  clientId: string
}

export default function HairAssessmentManager({
  clientId,
}: HairAssessmentManagerProps) {
  const [isFormOpen, setIsFormOpen] = useState(false)

  const [form, setForm] =
    useState<HairAssessmentFormData>(
      createEmptyAssessmentForm
    )

  const [error, setError] = useState("")

  const [previewPayload, setPreviewPayload] =
    useState<HairAssessmentInsert | null>(null)

  function updateField<
    K extends keyof HairAssessmentFormData
  >(
    field: K,
    value: HairAssessmentFormData[K]
  ) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }))

    setError("")
    setPreviewPayload(null)
  }

  function handleOpenForm() {
    setForm(createEmptyAssessmentForm())
    setError("")
    setPreviewPayload(null)
    setIsFormOpen(true)
  }

  function handleCancelForm() {
    const confirmed = window.confirm(
      "Discard this assessment draft?"
    )

    if (!confirmed) {
      return
    }

    setForm(createEmptyAssessmentForm())
    setError("")
    setPreviewPayload(null)
    setIsFormOpen(false)
  }

  function handlePrepareAssessment() {
    setError("")
    setPreviewPayload(null)

    const validationError =
      validateAssessmentForm(form)

    if (validationError) {
      setError(validationError)
      return
    }

    const payload = buildAssessmentInsert(
      clientId,
      form
    )

    setPreviewPayload(payload)
  }

  return (
    <div className="space-y-6">

      {/* Assessment Header */}

      <section className="rounded-xl bg-white p-6 shadow">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-zinc-950">
              Hair Assessments
            </h2>

            <p className="mt-1 text-sm text-zinc-600">
              Document hair characteristics and track
              client progress over time.
            </p>
          </div>

          {!isFormOpen && (
            <button
              type="button"
              onClick={handleOpenForm}
              className="rounded-lg bg-zinc-950 px-4 py-3 text-sm font-medium text-white hover:bg-zinc-800"
            >
              + New Assessment
            </button>
          )}
        </div>
      </section>

      {/* New Assessment Form */}

      {isFormOpen && (
        <>
          <HairAssessmentForm
            form={form}
            onChange={updateField}
          />

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-4 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-5 shadow">
            <p className="text-sm text-zinc-600">
              Review the assessment before saving.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCancelForm}
                className="rounded-lg border border-zinc-400 bg-white px-4 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handlePrepareAssessment}
                className="rounded-lg bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800"
              >
                Validate Assessment
              </button>
            </div>
          </section>

          {/* Temporary Development Preview */}

          {previewPayload && (
            <section className="rounded-xl border border-green-200 bg-white p-6 shadow">
              <h3 className="font-semibold text-green-800">
                Assessment validated successfully
              </h3>

              <p className="mt-2 text-sm text-zinc-600">
                The following payload is ready for Supabase.
                No database record has been created yet.
              </p>

              <pre className="mt-4 overflow-x-auto rounded-lg bg-zinc-950 p-4 text-sm text-white">
                {JSON.stringify(
                  previewPayload,
                  null,
                  2
                )}
              </pre>
            </section>
          )}
        </>
      )}

      {/* Future Assessment History */}

      {!isFormOpen && (
        <section className="rounded-xl bg-white p-6 shadow">
          <h2 className="text-lg font-semibold text-zinc-950">
            Assessment History
          </h2>

          <p className="mt-3 text-sm text-zinc-600">
            Assessment history will be available once
            database integration is complete.
          </p>
        </section>
      )}
    </div>
  )
}
