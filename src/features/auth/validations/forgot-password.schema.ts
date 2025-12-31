import { useTranslations } from "next-intl"
import { z } from "zod"
import { emailField, phoneField, validateEmailOrPhone } from "@/shared/schema"

export function useForgotPasswordSchema() {
  const t = useTranslations("AuthPage")

  return z
    .object({
      email: emailField,
      phone: phoneField
    })
    .superRefine((data, ctx) => {
      validateEmailOrPhone(data, ctx, t as (key: string) => string)
    })
}

export type ForgotPasswordSchemaType = z.infer<
  ReturnType<typeof useForgotPasswordSchema>
>
