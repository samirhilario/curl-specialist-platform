
import type {
  CurlType,
  HairDensity,
  HairTexture,
  HairPorosity,
  SurfaceTexture,
  HydrationLevel,
  HairElasticity,
  ConditionRating,
} from "@/types/hairAssessment"

import type {
  SelectOption,
} from "@/components/forms/FormSelect"

export const CURL_TYPE_OPTIONS: SelectOption<CurlType>[] = [
  { label: "Type 1 - Straight", value: "1" },
  { label: "Type 2A", value: "2A" },
  { label: "Type 2B", value: "2B" },
  { label: "Type 2C", value: "2C" },
  { label: "Type 3A", value: "3A" },
  { label: "Type 3B", value: "3B" },
  { label: "Type 3C", value: "3C" },
  { label: "Type 4A", value: "4A" },
  { label: "Type 4B", value: "4B" },
  { label: "Type 4C", value: "4C" },
]

export const DENSITY_OPTIONS: SelectOption<HairDensity>[] = [
  { label: "Low", value: "Low" },
  { label: "Medium", value: "Medium" },
  { label: "High", value: "High" },
]

export const TEXTURE_OPTIONS: SelectOption<HairTexture>[] = [
  { label: "Fine", value: "Fine" },
  { label: "Medium", value: "Medium" },
  { label: "Coarse", value: "Coarse" },
]

export const POROSITY_OPTIONS: SelectOption<HairPorosity>[] = [
  { label: "Low", value: "Low" },
  { label: "Normal", value: "Normal" },
  { label: "High", value: "High" },
]

export const SURFACE_TEXTURE_OPTIONS: SelectOption<SurfaceTexture>[] = [
  { label: "Smooth", value: "Smooth" },
  { label: "Rough", value: "Rough" },
]

export const HYDRATION_OPTIONS: SelectOption<HydrationLevel>[] = [
  { label: "Low", value: "Low" },
  { label: "Moderate", value: "Moderate" },
  { label: "High", value: "High" },
]

export const ELASTICITY_OPTIONS: SelectOption<HairElasticity>[] = [
  { label: "Low", value: "Low" },
  { label: "Normal", value: "Normal" },
  { label: "High", value: "High" },
]

export const CONDITION_RATINGS: readonly ConditionRating[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
]
