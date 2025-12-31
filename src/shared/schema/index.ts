import type { RefinementCtx } from "zod"
import { z } from "zod"
import { isValidPhoneNumber } from "react-phone-number-input"

export * from "./otp.schema"

export function validateEmailOrPhone(
  data: { email?: string; phone?: string },
  ctx: RefinementCtx,
  t: (key: string) => string
): void {
  const email = data.email?.trim() ?? ""
  const phone = data.phone?.trim() ?? ""
  const hasEmail = email.length > 0
  const hasPhone = phone.length > 0
  const hasAtLeastOne = hasEmail || hasPhone

  // 1. Require at least one
  if (!hasAtLeastOne) {
    ctx.addIssue({
      code: "custom",
      message: String(t("emailOrPhoneRequired")),
      path: ["email"]
    })
    ctx.addIssue({
      code: "custom",
      message: String(t("emailOrPhoneRequired")),
      path: ["phone"]
    })
    return
  }

  // 2. Validate email only if present
  if (hasEmail) {
    const valid = z.string().email().safeParse(email)
    if (!valid.success) {
      ctx.addIssue({
        code: "custom",
        message: String(t("invalidEmail")),
        path: ["email"]
      })
    }
  }

  // 3. Validate phone only if present
  if (hasPhone) {
    try {
      const isValid = isValidPhoneNumber(phone)

      if (!isValid) {
        ctx.addIssue({
          code: "custom",
          message: String(t("invalidPhone")),
          path: ["phone"]
        })
      }
    } catch {
      // If parsing fails, consider it invalid
      ctx.addIssue({
        code: "custom",
        message: String(t("invalidPhone")),
        path: ["phone"]
      })
    }
  }
}

export function validatePasswordMatch(
  data: { password: string; confirmPassword: string },
  ctx: RefinementCtx,
  t: (key: string, params?: Record<string, string>) => string,
  confirmPath = "confirmPassword"
): void {
  if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: "custom",
      message: String(t("passwordsMustMatch")),
      path: [confirmPath]
    })
  }
}

export const passwordField = (
  t: (key: string, params?: Record<string, string>) => string
): z.ZodString => z.string().min(6, String(t("passwordMin", { count: "6" })))

// Normalize null/undefined to empty string so Zod doesn't receive null
export const emailField = z
  .string()
  .nullable()
  .optional()
  .transform((val) => val ?? "")

export const phoneField = z
  .string()
  .nullable()
  .optional()
  .transform((val) => val ?? "")
