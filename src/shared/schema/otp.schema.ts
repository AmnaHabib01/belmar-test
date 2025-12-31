import { useTranslations } from "next-intl"
import { z } from "zod"

export function useOtpSchema() {
  const t = useTranslations("AuthPage")

  return z.object({
    otp: z.string().length(6, t("otpInvalid"))
  })
}

export type OtpSchemaType = z.infer<ReturnType<typeof useOtpSchema>>
