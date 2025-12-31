import { type ClassValue, clsx } from "clsx"
import type { FieldValues, Path, UseFormReturn } from "react-hook-form"
import { twMerge } from "tailwind-merge"

const SPACE_REGEX = /\s+/

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const normalizePhone = (phone?: string | null) => {
  if (!phone) return
  return phone.startsWith("+") ? phone : `+${phone}`
}

export const applyFieldErrors = <T extends FieldValues>(
  form: UseFormReturn<T>,
  errors?: { field: string; message: string }[]
) => {
  if (!errors) return
  for (const err of errors) {
    if (!err.field) continue
    form.setError(err.field as Path<T>, {
      message: err.message
    })
  }
}

export const getInitials = (name?: string | null, letters = 2) => {
  if (!name) return "U"

  const parts = name.trim().split(SPACE_REGEX).filter(Boolean)

  if (parts.length === 0) return "U"

  return parts
    .slice(0, letters)
    .map((word) => word[0].toUpperCase())
    .join("")
}
