// edit-user.schema.ts
import { z } from "zod"
import { useTranslations } from "next-intl"

export const useEditUserSchema = () => {
  const t = useTranslations("AdminPage.editUser.validation")

  return z.object({
    name: z.string().min(2, t("name.min")),
    age: z
      .union([z.string(), z.number()])
      .refine(
        (val) => {
          if (val === "" || val === null || val === undefined) {
            return false
          }
          if (typeof val === "string" && val.trim() === "") {
            return false
          }
          return true
        },
        { message: t("age.min") }
      )
      .transform((val) => {
        if (typeof val === "string") {
          const trimmed = val.trim()
          if (trimmed === "") {
            throw new Error(t("age.min"))
          }
          const num = Number.parseInt(trimmed, 10)
          if (Number.isNaN(num)) {
            throw new Error(t("age.integer"))
          }
          return num
        }
        if (typeof val === "number" && (Number.isNaN(val) || val < 1)) {
          throw new Error(t("age.minValue"))
        }
        return val
      })
      .pipe(z.number().min(1, t("age.minValue")).int(t("age.integer"))),
    gender: z.enum(["male", "female", "other"], {
      message: t("gender.invalid")
    })
  })
}

export type EditUserSchemaType = z.infer<ReturnType<typeof useEditUserSchema>>
