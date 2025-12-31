"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"
import type React from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { FormInputField } from "@/shared/components/form"
import { useRouter as useI18nRouter } from "@/i18n/navigation"
import AuthLayout from "../components/AuthLayout"
import {
  type ResetPasswordSchemaType,
  useResetPasswordSchema
} from "../validations"
import { resetPassword } from "../actions"
import { applyFieldErrors } from "@/lib/utils"

interface ResetPasswordPageProps {
  token: string
}
const ResetPasswordPage: React.FC<ResetPasswordPageProps> = ({ token }) => {
  const t = useTranslations("AuthPage")
  const router = useI18nRouter()
  const resetPasswordSchema = useResetPasswordSchema()

  const form = useForm<ResetPasswordSchemaType>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmNewPassword: ""
    }
  })

  const onSubmit = async (values: ResetPasswordSchemaType) => {
    if (!token) {
      toast.error(t("invalid_token") || "Invalid reset token")
      return
    }

    try {
      const response = await resetPassword(values, token)

      // 1) Field errors
      if ("errors" in response) {
        applyFieldErrors(form, response.errors)
        return
      }

      // 2) Success
      if ("success" in response && response.success) {
        toast.success(t(response.code) || "Password reset successfully")
        router.push("/login")
        return
      }

      // 3) Fallback
      toast.error(t(response.code) || "Failed to reset password")
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to reset password"
      )
    }
  }

  return (
    <AuthLayout
      title={t("resetPasswordTitle")}
      description={t("resetPasswordDescription")}
      form={form}
      onSubmit={onSubmit}
      formId="reset-password-form"
      buttonText={t("resetPasswordButton")}
    >
      <FormInputField
        name="newPassword"
        label={t("newPassword")}
        type="password"
        placeHolder={t("newPasswordPlaceholder")}
        control={form.control}
        error={!!form.formState.errors.newPassword}
      />

      <FormInputField
        name="confirmNewPassword"
        label={t("confirmNewPassword")}
        type="password"
        placeHolder={t("confirmNewPasswordPlaceholder")}
        control={form.control}
        error={!!form.formState.errors.confirmNewPassword}
      />
    </AuthLayout>
  )
}

export default ResetPasswordPage
