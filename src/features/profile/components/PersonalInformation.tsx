"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { useTranslations } from "next-intl"

import {
  FormInputField,
  FormSelectField,
  SubmitButton
} from "@/shared/components/form"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/shared/components/ui/card"
import { Form } from "@/shared/components/ui/form"
import { useAuthStore } from "@/stores/auth-store"
import {
  usePersonalInformationSchema,
  type PersonalInformationSchemaType
} from "../validations/personal-information.schema"
import { updateProfile } from "../actions"
import { toast } from "sonner"
import { applyFieldErrors } from "@/lib/utils"

const PersonalInformation = () => {
  const t = useTranslations("Dashboard.profile")
  const personalInfoSchema = usePersonalInformationSchema()
  const user = useAuthStore((s) => s.user)
  const setUser = useAuthStore((s) => s.setUser)
  const token = useAuthStore((s) => s.token)

  const form = useForm<PersonalInformationSchemaType>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      name: "",
      gender: "male",
      age: ""
    }
  })

  useEffect(() => {
    if (user) {
      form.setValue("name", user.name)
      form.setValue("gender", user.gender)
      form.setValue("age", user.age?.toString() ?? "")
    }
  }, [user, form.setValue])

  const onSubmit = async (values: PersonalInformationSchemaType) => {
    if (!token) {
      toast.error("Session expired. Please log in again.")
      return
    }
    const ageNumber = Number(values.age)
    const res = await updateProfile({ ...values, age: ageNumber }, token)
    if (res.success) {
      if (user) {
        setUser({
          ...user,
          name: values.name,
          gender: values.gender,
          age: Number.isNaN(ageNumber) ? user.age : ageNumber
        })
      }
      form.reset(values)
      toast.success(t(res.code) || "Profile updated successfully")
      return
    }

    if ("errors" in res) {
      applyFieldErrors(form, res.errors)
      return
    }

    toast.error(t(res.code) || "Failed to update profile")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("title")}</CardTitle>
        <CardDescription>{t("description")}</CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <FormInputField
                name="name"
                label={t("nameLabel")}
                type="text"
                placeHolder={t("namePlaceholder")}
                control={form.control}
                error={!!form.formState.errors.name}
              />

              <FormSelectField
                name="gender"
                id="gender"
                label={t("genderLabel")}
                control={form.control}
                placeholder={t("genderPlaceholder")}
                options={[
                  { label: t("genderOptions.male"), value: "male" },
                  { label: t("genderOptions.female"), value: "female" },
                  { label: t("genderOptions.other"), value: "other" }
                ]}
                error={!!form.formState.errors.gender}
              />

              <FormInputField
                name="age"
                label={t("ageLabel")}
                type="number"
                placeHolder={t("agePlaceholder")}
                control={form.control}
                error={!!form.formState.errors.age}
              />
            </div>

            <div className="mt-6 flex justify-end">
              <SubmitButton
                type="submit"
                isSubmitting={form.formState.isSubmitting}
                disabled={!form.formState.isDirty}
              >
                {t("save")}
              </SubmitButton>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

export default PersonalInformation
