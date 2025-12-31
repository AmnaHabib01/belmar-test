"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"
import type React from "react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { FormInputField } from "@/shared/components/form"
import { Link } from "@/i18n/navigation"
import AuthLayout from "../components/AuthLayout"
import AuthTabs from "../components/AuthTabs"

import { useRouter } from "@/i18n/navigation"
import { useAuthStore } from "@/stores/auth-store"
import { login, verifyCode } from "../actions"
import { useOtp } from "../hooks/use-otp"

import { applyFieldErrors, normalizePhone } from "@/lib/utils"
import { type LoginSchemaType, useLoginSchema } from "../validations"
import type { OtpSchemaType } from "@/shared/schema"

const LoginFormTabs: React.FC = () => {
  const t = useTranslations("AuthPage")
  const router = useRouter()
  const { fetchAndSetUser } = useAuthStore()
  const [otpToken, setOtpToken] = useState<string | null>(null)

  const form = useForm<LoginSchemaType>({
    resolver: zodResolver(useLoginSchema()) as never,
    defaultValues: {
      email: "",
      phone: "",
      password: ""
    }
  })

  const onOtpSubmit = async (values: OtpSchemaType) => {
    if (!otpToken) return

    try {
      const response = await verifyCode(values, otpToken, "email_verification")
      if ("token" in response && response.token) {
        const user = await fetchAndSetUser(response.token)
        if (user) {
          toast.success(t("loginSuccess") || "OTP verified successfully")
          setOtpToken(null)
          router.push(
            user.role === "ADMIN" ? "/dashboard/admin" : "/dashboard/patient"
          )
        }
      } else {
        toast.error(t(response.code) || "Invalid OTP")
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "OTP verification failed"
      )
    }
  }

  const { renderOtp } = useOtp({
    otpToken,
    title: t("welcomeBack"),
    description: t("loginDescription"),
    buttonText: t("verifyOtp"),
    onSubmit: onOtpSubmit,
    onBack: () => setOtpToken(null)
  })

  const onSubmit = async (values: LoginSchemaType) => {
    try {
      const normalizedPhone = normalizePhone(values.phone)
      const response = await login({
        ...values,
        ...(normalizedPhone ? { phone: normalizedPhone } : {})
      })

      // 1) OTP required
      if (!response.success && "otpToken" in response && response.otpToken) {
        setOtpToken(response.otpToken)
        toast.success(t(response.code) || "OTP sent successfully")
        return
      }

      // 2) Field errors
      if ("errors" in response) {
        applyFieldErrors(form, response.errors)
        return
      }

      // 3) Successful login
      if ("token" in response && response.token) {
        const user = await fetchAndSetUser(response.token)
        if (user) {
          toast.success(t(response.code) || "Login successful")
          router.push(
            user.role === "ADMIN" ? "/dashboard/admin" : "/dashboard/patient"
          )
        }
        return
      }

      toast.error(t(response.code) || "Login failed")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Login failed")
    }
  }

  const otpView = renderOtp()
  if (otpView) return otpView

  return (
    <AuthLayout
      title={t("welcomeBack")}
      description={t("loginDescription")}
      form={form}
      onSubmit={onSubmit}
      formId="login-form"
      buttonText={t("login-button")}
      footer={
        <div className="text-center text-slate-600 text-sm">
          <Link
            href="/signup"
            className="font-medium text-primary hover:underline"
          >
            {t("switchToSignup")}
          </Link>
        </div>
      }
    >
      <AuthTabs form={form} />

      <FormInputField
        name="password"
        label={t("password")}
        type="password"
        placeHolder={t("passwordPlaceholder")}
        control={form.control}
        error={!!form.formState.errors.password}
        showReset
        resetLabel={t("forgotPassword")}
      />
    </AuthLayout>
  )
}

export default LoginFormTabs
