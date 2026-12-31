
import type {
  HairAssessmentForm,
  HairAssessmentInsert,
} from "@/types/hairAssessment"

export function getLocalDate(): string {
  const today = new Date()

  const year = today.getFullYear()

  const month = String(
    today.getMonth() + 1
  ).padStart(2, "0")

  const day = String(
    today.getDate()
  ).padStart(2, "0")

  return `${year}-${month}-${day}`
}

export function createEmptyAssessmentForm(): HairAssessmentForm {
  return {
    assessment_date: getLocalDate(),

    curl_type: "",
    density: "",
    texture: "",
    porosity: "",
    surface_texture: "",
    hydration_level: "",
    elasticity: "",

    hair_condition_rating: "",
    hair_condition_notes: "",

    scalp_condition_rating: "",
    scalp_condition_notes: "",

    preferred_cut_style: "",
    assessment_notes: "",
  }
}

export function validateAssessmentForm(
  form: HairAssessmentForm
): string | null {
  if (!form.assessment_date) {
    return "Assessment date is required."
  }

  if (form.assessment_date > getLocalDate()) {
    return "Assessment date cannot be in the future."
  }

  const hasAssessmentData = Object.entries(form)
    .some(([field, value]) => {
      if (field === "assessment_date") {
        return false
      }

      if (typeof value === "string") {
        return value.trim() !== ""
      }

      return typeof value === "number"
    })

  if (!hasAssessmentData) {
    return "Please complete at least one assessment field."
  }

  return null
}

export function buildAssessmentInsert(
  clientId: string,
  form: HairAssessmentForm
): HairAssessmentInsert {
  return {
    client_id: clientId,
    assessment_date: form.assessment_date,

    curl_type: form.curl_type || null,
    density: form.density || null,
    texture: form.texture || null,
    porosity: form.porosity || null,
    surface_texture: form.surface_texture || null,
    hydration_level: form.hydration_level || null,
    elasticity: form.elasticity || null,

    hair_condition_rating:
      form.hair_condition_rating === ""
        ? null
        : form.hair_condition_rating,

    hair_condition_notes:
      form.hair_condition_notes.trim() || null,

    scalp_condition_rating:
      form.scalp_condition_rating === ""
        ? null
        : form.scalp_condition_rating,

    scalp_condition_notes:
      form.scalp_condition_notes.trim() || null,

    preferred_cut_style:
      form.preferred_cut_style.trim() || null,

    assessment_notes:
      form.assessment_notes.trim() || null,
  }
}
