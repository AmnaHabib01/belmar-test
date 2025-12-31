import { useTranslations } from "next-intl"
import { z } from "zod"
import { passwordField, validatePasswordMatch } from "@/shared/schema"

export function useResetPasswordSchema() {
  const t = useTranslations("AuthPage")
  const passwordFieldT = t as (
    key: string,
    params?: Record<string, string>
  ) => string

  return z
    .object({
      newPassword: passwordField(passwordFieldT),
      confirmNewPassword: passwordField(passwordFieldT)
    })
    .superRefine((data, ctx) => {
      validatePasswordMatch(
        {
          password: data.newPassword,
          confirmPassword: data.confirmNewPassword
        },
        ctx,
        t as (key: string, params?: Record<string, string>) => string,
        "confirmNewPassword"
      )
    })
}

export type ResetPasswordSchemaType = z.infer<
  ReturnType<typeof useResetPasswordSchema>
>
