import { isValidPhoneNumber } from "react-phone-number-input"
import { useTranslations } from "next-intl"
import z from "zod"

export const useUpdateEmailSchema = () => {
  const t = useTranslations("Dashboard.contactInfo.errors")
  return z.object({
    contact: z.string().email(t("invalidEmail"))
  })
}

export const useUpdatePhoneSchema = () => {
  const t = useTranslations("Dashboard.contactInfo.errors")
  return z.object({
    contact: z
      .string()
      .min(8, t("invalidPhone"))
      .refine(isValidPhoneNumber, t("invalidPhone"))
  })
}
