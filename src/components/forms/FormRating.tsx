
"use client"

import type {
  ConditionRating,
} from "@/types/hairAssessment"

import {
  CONDITION_RATINGS,
} from "@/constants/hairAssessmentOptions"

type FormRatingProps = {
  label: string
  value: ConditionRating | ""
  onChange: (value: ConditionRating | "") => void
  disabled?: boolean
}

export default function FormRating({
  label,
  value,
  onChange,
  disabled = false,
}: FormRatingProps) {
  return (
    <fieldset disabled={disabled}>
      <legend className="text-sm font-medium text-zinc-800">
        {label}
      </legend>

      <div className="mt-2 grid grid-cols-5 gap-2 sm:grid-cols-10">
        {CONDITION_RATINGS.map((rating) => (
          <button
            key={rating}
            type="button"
            aria-label={`${label}: ${rating} out of 10`}
            aria-pressed={value === rating}
            onClick={() => onChange(rating)}
            className={`rounded-lg border p-3 text-sm font-medium transition-colors disabled:opacity-50 ${
              value === rating
                ? "border-zinc-950 bg-zinc-950 text-white"
                : "border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100"
            }`}
          >
            {rating}
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-sm text-zinc-600">
          {value === ""
            ? "Not assessed"
            : `Selected rating: ${value}/10`}
        </p>

        <button
          type="button"
          disabled={value === ""}
          onClick={() => onChange("")}
          className="text-sm font-medium text-zinc-700 hover:text-zinc-950 disabled:opacity-40"
        >
          Clear rating
        </button>
      </div>
    </fieldset>
  )
}
