import { useTranslations } from "next-intl"
import { z } from "zod"
import { passwordField, validatePasswordMatch } from "@/shared/schema"

export const useChangePasswordSchema = () => {
  const authT = useTranslations("AuthPage")
  const passwordFieldT = authT as (
    key: string,
    params?: Record<string, string>
  ) => string

  return z
    .object({
      currentPassword: passwordField(passwordFieldT),
      newPassword: passwordField(passwordFieldT),
      confirmPassword: passwordField(passwordFieldT)
    })
    .superRefine((data, ctx) => {
      validatePasswordMatch(
        {
          password: data.newPassword,
          confirmPassword: data.confirmPassword
        },
        ctx,
        passwordFieldT
      )
    })
}

export type ChangePasswordSchemaType = z.infer<
  ReturnType<typeof useChangePasswordSchema>
>
