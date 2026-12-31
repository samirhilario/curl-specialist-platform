
// Hair characteristic types

export type CurlType =
  | "1"
  | "2A"
  | "2B"
  | "2C"
  | "3A"
  | "3B"
  | "3C"
  | "4A"
  | "4B"
  | "4C"

export type HairDensity =
  | "Low"
  | "Medium"
  | "High"

export type HairTexture =
  | "Fine"
  | "Medium"
  | "Coarse"

export type HairPorosity =
  | "Low"
  | "Normal"
  | "High"

export type SurfaceTexture =
  | "Smooth"
  | "Rough"

export type HydrationLevel =
  | "Low"
  | "Moderate"
  | "High"

export type HairElasticity =
  | "Low"
  | "Normal"
  | "High"

export type ConditionRating =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10

// Database record

export type HairAssessment = {
  id: string
  client_id: string
  assessment_date: string

  curl_type: string | null
  density: string | null
  texture: string | null
  porosity: string | null
  surface_texture: string | null
  hydration_level: string | null
  elasticity: string | null

  hair_condition_rating: number | null
  hair_condition_notes: string | null

  scalp_condition_rating: number | null
  scalp_condition_notes: string | null

  preferred_cut_style: string | null
  assessment_notes: string | null

  created_at: string
  updated_at: string
}

// Editable form state

export type HairAssessmentForm = {
  assessment_date: string

  curl_type: CurlType | ""
  density: HairDensity | ""
  texture: HairTexture | ""
  porosity: HairPorosity | ""
  surface_texture: SurfaceTexture | ""
  hydration_level: HydrationLevel | ""
  elasticity: HairElasticity | ""

  hair_condition_rating: ConditionRating | ""
  hair_condition_notes: string

  scalp_condition_rating: ConditionRating | ""
  scalp_condition_notes: string

  preferred_cut_style: string
  assessment_notes: string
}

// Data submitted when creating an assessment

export type HairAssessmentInsert = Omit<
  HairAssessment,
  "id" | "created_at" | "updated_at"
>

// Data submitted when updating an assessment

export type HairAssessmentUpdate = Partial<
  Omit<HairAssessmentInsert, "client_id">
>
