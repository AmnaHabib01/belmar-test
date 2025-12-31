"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useTranslations } from "next-intl"
import { toast } from "sonner"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/shared/components/ui/card"
import { Form } from "@/shared/components/ui/form"
import { FormInputField, SubmitButton } from "@/shared/components/form"
import {
  useChangePasswordSchema,
  type ChangePasswordSchemaType
} from "../validations/change-password.schema"
import { updatePassword } from "../actions"
import { applyFieldErrors } from "@/lib/utils"
import { useAuthStore } from "@/stores/auth-store"

const ChangePassword = () => {
  const t = useTranslations("Dashboard.changePassword")
  const token = useAuthStore((s) => s.token)
  const changePasswordSchema = useChangePasswordSchema()

  const form = useForm<ChangePasswordSchemaType>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    }
  })

  const onSubmit = async (values: ChangePasswordSchemaType) => {
    const res = await updatePassword(
      values.currentPassword,
      values.newPassword,
      token
    )

    if (res.success) {
      toast.success(t(res.code))
      form.reset({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      })
    } else if ("errors" in res) {
      applyFieldErrors(form, res.errors)
    } else {
      toast.error(t(res.code))
    }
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
            <FormInputField
              name="currentPassword"
              label={t("currentPasswordLabel")}
              type="password"
              placeHolder={t("currentPasswordPlaceholder")}
              control={form.control}
              error={!!form.formState.errors.currentPassword}
            />

            <FormInputField
              name="newPassword"
              label={t("newPasswordLabel")}
              type="password"
              placeHolder={t("newPasswordPlaceholder")}
              control={form.control}
              error={!!form.formState.errors.newPassword}
            />

            <FormInputField
              name="confirmPassword"
              label={t("confirmPasswordLabel")}
              type="password"
              placeHolder={t("confirmPasswordPlaceholder")}
              control={form.control}
              error={!!form.formState.errors.confirmPassword}
            />

            <div className="mt-6 flex justify-end">
              <SubmitButton
                type="submit"
                isSubmitting={form.formState.isSubmitting}
                disabled={!form.formState.isDirty}
              >
                {t("updatePassword")}
              </SubmitButton>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

export default ChangePassword
