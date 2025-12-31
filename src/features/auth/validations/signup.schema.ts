import { useTranslations } from "next-intl"
import { z } from "zod"
import {
  emailField,
  passwordField,
  phoneField,
  validateEmailOrPhone,
  validatePasswordMatch
} from "@/shared/schema"

export function useSignupSchema() {
  const t = useTranslations("AuthPage")

  const passwordFieldT = t as (
    key: string,
    params?: Record<string, string>
  ) => string

  return z
    .object({
      name: z.string().min(1, t("nameRequired")),
      email: emailField,
      phone: phoneField,
      password: passwordField(passwordFieldT),
      confirmPassword: passwordField(passwordFieldT),

      age: z
        .string()
        .transform((val, ctx) => {
          const num = Number.parseInt(val, 10)

          if (Number.isNaN(num)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: t("ageInvalid") || "Age must be a valid number"
            })
            return z.NEVER
          }

          return num
        })
        .pipe(
          z
            .number()
            .min(1, t("ageMin") || "Age must be at least 1")
            .max(150, t("ageMax") || "Age must be less than 150")
        ),
      gender: z.enum(
        ["male", "female", "other"],
        t("genderRequired") || "Gender is required"
      )
    })
    .superRefine((data, ctx) => {
      validateEmailOrPhone(data, ctx, t as (key: string) => string)
      validatePasswordMatch(
        { password: data.password, confirmPassword: data.confirmPassword },
        ctx,
        t as (key: string, params?: Record<string, string>) => string
      )
    })
}

export type SignupSchemaType = z.infer<ReturnType<typeof useSignupSchema>>
