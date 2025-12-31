"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"
import type React from "react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import AuthLayout from "../components/AuthLayout"
import AuthTabs from "../components/AuthTabs"
import ResetLinkSent from "../components/ResetLinkSent"
import {
  type ForgotPasswordSchemaType,
  useForgotPasswordSchema
} from "../validations"
import { requestPasswordReset } from "../actions"
import { applyFieldErrors } from "@/lib/utils"

const ForgotPasswordPage: React.FC = () => {
  const t = useTranslations("AuthPage")
  const forgotSchema = useForgotPasswordSchema()
  const [identifier, setIdentifier] = useState<string | null>(null)
  const [isSent, setIsSent] = useState(false)

  const form = useForm<ForgotPasswordSchemaType>({
    resolver: zodResolver(forgotSchema) as never,
    defaultValues: {
      email: "",
      phone: ""
    }
  })

  const onSubmit = async (values: ForgotPasswordSchemaType) => {
    try {
      const response = await requestPasswordReset({
        ...values
      })

      // 1) Field errors
      if ("errors" in response) {
        applyFieldErrors(form, response.errors)
        return
      }

      // 2) Success
      if ("success" in response && response.success) {
        toast.success(
          t(response.code ?? "resetLinkSent") ||
            "Password reset link sent successfully"
        )
        setIdentifier(values.email || values.phone || "")
        form.reset()
        setIsSent(true)
        return
      }

      // 3) Fallback
      toast.error(
        t(response.code ?? "resetLinkError") || "Failed to send reset link"
      )
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to send reset link"
      )
    }
  }

  if (isSent && identifier) {
    return <ResetLinkSent identifier={identifier} />
  }

  return (
    <AuthLayout
      title={t("forgotTitle")}
      description={t("forgotDescription")}
      form={form}
      onSubmit={onSubmit}
      formId="forgot-form"
      buttonText={t("sendReset")}
    >
      <AuthTabs form={form} />
    </AuthLayout>
  )
}

export default ForgotPasswordPage
