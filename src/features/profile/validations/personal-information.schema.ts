import { useTranslations } from "next-intl"
import { z } from "zod"

export const usePersonalInformationSchema = () => {
  const t = useTranslations("Dashboard") as unknown as (key: string) => string

  return z.object({
    name: z.string().min(1, t("personalInfo.nameRequired")),
    gender: z.enum(["male", "female", "other"], {
      message: t("personalInfo.genderRequired")
    }),
    age: z
      .string()
      .min(1, t("personalInfo.ageRequired"))
      .refine((val) => !Number.isNaN(Number(val)), {
        message: t("personalInfo.ageMustBeNumber")
      })
      .refine(
        (val) => {
          const num = Number(val)
          return num >= 1 && num <= 150
        },
        {
          message: t("personalInfo.ageRange")
        }
      )
  })
}

export type PersonalInformationSchemaType = z.infer<
  ReturnType<typeof usePersonalInformationSchema>
>
