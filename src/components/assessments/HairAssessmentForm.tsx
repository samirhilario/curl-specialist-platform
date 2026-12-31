
"use client"

import type {
  HairAssessmentForm as HairAssessmentFormData,
} from "@/types/hairAssessment"

import FormField from "@/components/forms/FormField"
import FormSelect from "@/components/forms/FormSelect"
import FormTextarea from "@/components/forms/FormTextarea"
import FormRating from "@/components/forms/FormRating"

import {
  CURL_TYPE_OPTIONS,
  DENSITY_OPTIONS,
  TEXTURE_OPTIONS,
  POROSITY_OPTIONS,
  SURFACE_TEXTURE_OPTIONS,
  HYDRATION_OPTIONS,
  ELASTICITY_OPTIONS,
} from "@/constants/hairAssessmentOptions"

type HairAssessmentFormProps = {
  form: HairAssessmentFormData

  onChange: <
    K extends keyof HairAssessmentFormData
  >(
    field: K,
    value: HairAssessmentFormData[K]
  ) => void

  disabled?: boolean
}

export default function HairAssessmentForm({
  form,
  onChange,
  disabled = false,
}: HairAssessmentFormProps) {
  return (
    <fieldset
      disabled={disabled}
      className="min-w-0 space-y-6 disabled:opacity-70"
    >

      {/* Assessment Information */}

      <section className="rounded-xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold text-zinc-950">
          Assessment Information
        </h2>

        <p className="mt-1 text-sm text-zinc-600">
          Record the date of the hair assessment.
        </p>

        <div className="mt-5 max-w-sm">
          <FormField
            label="Assessment Date"
            type="date"
            value={form.assessment_date}
            required
            onChange={(value) =>
              onChange("assessment_date", value)
            }
          />
        </div>
      </section>

      {/* Hair Characteristics */}

      <section className="rounded-xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold text-zinc-950">
          Hair Characteristics
        </h2>

        <p className="mt-1 text-sm text-zinc-600">
          Document the client's current hair characteristics.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">

          <FormSelect
            label="Curl Type"
            value={form.curl_type}
            options={CURL_TYPE_OPTIONS}
            placeholder="Select curl type"
            onChange={(value) =>
              onChange("curl_type", value)
            }
          />

          <FormSelect
            label="Density"
            value={form.density}
            options={DENSITY_OPTIONS}
            placeholder="Select density"
            onChange={(value) =>
              onChange("density", value)
            }
          />

          <FormSelect
            label="Texture"
            value={form.texture}
            options={TEXTURE_OPTIONS}
            placeholder="Select texture"
            onChange={(value) =>
              onChange("texture", value)
            }
          />

          <FormSelect
            label="Porosity"
            value={form.porosity}
            options={POROSITY_OPTIONS}
            placeholder="Select porosity"
            onChange={(value) =>
              onChange("porosity", value)
            }
          />

          <FormSelect
            label="Surface Texture"
            value={form.surface_texture}
            options={SURFACE_TEXTURE_OPTIONS}
            placeholder="Select surface texture"
            onChange={(value) =>
              onChange("surface_texture", value)
            }
          />

          <FormSelect
            label="Hydration Level"
            value={form.hydration_level}
            options={HYDRATION_OPTIONS}
            placeholder="Select hydration level"
            onChange={(value) =>
              onChange("hydration_level", value)
            }
          />

          <FormSelect
            label="Elasticity"
            value={form.elasticity}
            options={ELASTICITY_OPTIONS}
            placeholder="Select elasticity"
            onChange={(value) =>
              onChange("elasticity", value)
            }
          />

        </div>
      </section>

      {/* Hair Condition */}

      <section className="rounded-xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold text-zinc-950">
          Hair Condition
        </h2>

        <p className="mt-1 text-sm text-zinc-600">
          Evaluate the overall condition of the client's hair.
        </p>

        <div className="mt-5 space-y-5">

          <FormRating
            label="Hair Condition Rating"
            value={form.hair_condition_rating}
            onChange={(value) =>
              onChange("hair_condition_rating", value)
            }
          />

          <FormTextarea
            label="Hair Condition Notes"
            value={form.hair_condition_notes}
            placeholder="Document dryness, damage, breakage, or other observations..."
            onChange={(value) =>
              onChange("hair_condition_notes", value)
            }
          />

        </div>
      </section>

      {/* Scalp Condition */}

      <section className="rounded-xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold text-zinc-950">
          Scalp Condition
        </h2>

        <p className="mt-1 text-sm text-zinc-600">
          Document observations about the client's scalp.
        </p>

        <div className="mt-5 space-y-5">

          <FormRating
            label="Scalp Condition Rating"
            value={form.scalp_condition_rating}
            onChange={(value) =>
              onChange("scalp_condition_rating", value)
            }
          />

          <FormTextarea
            label="Scalp Condition Notes"
            value={form.scalp_condition_notes}
            placeholder="Document scalp dryness, buildup, sensitivity, or other observations..."
            onChange={(value) =>
              onChange("scalp_condition_notes", value)
            }
          />

        </div>
      </section>

      {/* Styling Preferences */}

      <section className="rounded-xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold text-zinc-950">
          Styling Preferences
        </h2>

        <div className="mt-5">
          <FormTextarea
            label="Preferred Cut / Style"
            value={form.preferred_cut_style}
            placeholder="Describe the client's preferred haircut or styling approach..."
            onChange={(value) =>
              onChange("preferred_cut_style", value)
            }
          />
        </div>
      </section>

      {/* Additional Notes */}

      <section className="rounded-xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold text-zinc-950">
          Additional Assessment Notes
        </h2>

        <div className="mt-5">
          <FormTextarea
            label="Assessment Notes"
            value={form.assessment_notes}
            placeholder="Record additional observations and recommendations..."
            rows={5}
            onChange={(value) =>
              onChange("assessment_notes", value)
            }
          />
        </div>
      </section>

    </fieldset>
  )
}
