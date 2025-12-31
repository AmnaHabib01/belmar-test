// create-user.schema.ts
import { z } from "zod"
import { useTranslations } from "next-intl"
import { emailField, phoneField, validateEmailOrPhone } from "@/shared/schema"

export const useCreateUserSchema = () => {
  const t = useTranslations("AdminPage.createUser.validation")

  return z
    .object({
      name: z.string().min(2, t("name.min")),
      email: emailField,
      phone: phoneField,
      age: z
        .string()
        .transform((val, ctx) => {
          const num = Number.parseInt(val, 10)

          if (Number.isNaN(num)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: t("age.integer") || "Age must be a valid number"
            })
            return z.NEVER
          }

          return num
        })
        .pipe(
          z
            .number()
            .min(1, t("age.min") || "Age must be at least 1")
            .max(150, t("age.maxValue") || "Age must be less than 150")
        ),
      gender: z.enum(
        ["male", "female", "other"],
        t("gender.required") || "Gender is required"
      )
    })
    .superRefine((data, ctx) => {
      validateEmailOrPhone(data, ctx, t as (key: string) => string)
    })
}

export type CreateUserSchemaType = z.infer<
  ReturnType<typeof useCreateUserSchema>
>
