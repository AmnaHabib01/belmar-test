import { useTranslations } from "next-intl"
import { z } from "zod"
import {
  emailField,
  passwordField,
  phoneField,
  validateEmailOrPhone
} from "@/shared/schema"

export function useLoginSchema() {
  const t = useTranslations("AuthPage")

  return z
    .object({
      email: emailField,
      phone: phoneField,
      password: passwordField(
        t as (key: string, params?: Record<string, string>) => string
      )
    })
    .superRefine((data, ctx) => {
      validateEmailOrPhone(data, ctx, t as (key: string) => string)
    })
}

export type LoginSchemaType = z.infer<ReturnType<typeof useLoginSchema>>
