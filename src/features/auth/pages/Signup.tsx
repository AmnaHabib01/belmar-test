"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"
import type React from "react"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { FormSelectField, FormInputField } from "@/shared/components/form"
import { Link, useRouter } from "@/i18n/navigation"
import { useAuthStore } from "@/stores/auth-store"
import { signup, verifyCode } from "../actions"
import AuthLayout from "../components/AuthLayout"
import AuthTabs from "../components/AuthTabs"
import { useOtp } from "../hooks/use-otp"
import { type SignupSchemaType, useSignupSchema } from "../validations"
import type { OtpSchemaType } from "@/shared/schema"

import { applyFieldErrors } from "@/lib/utils"
import useGenderOptions from "../hooks/use-gender-options"

type SignupFormInput = Omit<SignupSchemaType, "age"> & {
  age: string
}

const SignupFormTabs: React.FC = () => {
  const t = useTranslations("AuthPage")
  const router = useRouter()
  const { fetchAndSetUser } = useAuthStore()
  const signupSchema = useSignupSchema()
  const genderOptions = useGenderOptions()
  const [otpToken, setOtpToken] = useState<string | null>(null)
  const form = useForm<SignupFormInput>({
    resolver: zodResolver(signupSchema) as never,
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      age: "",
      gender: undefined
    }
  })

  const onSubmit = async (values: SignupFormInput) => {
    try {
      const apiValues: SignupSchemaType = {
        ...values,
        age: Number.parseInt(values.age, 10)
      }
      const response = await signup(apiValues)

      // 1) OTP required
      if ("otpToken" in response && response.otpToken) {
        setOtpToken(response.otpToken)
        toast.success(t(response.code) || "OTP sent successfully")
        return
      }

      // 2) Field errors
      if ("errors" in response) {
        console.log(response.errors)
        applyFieldErrors(form, response.errors)
        return
      }

      if (response.code === "email_taken") {
        form.setError("email", {
          message: t("email_taken")
        })
        return
      }
      if (response.code === "phone_taken") {
        form.setError("phone", {
          message: t("phone_taken")
        })
        return
      }

      // 3) Fallback
      toast.error(t(response.code) || "Signup failed")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Signup failed")
    }
  }

  const onOtpSubmit = async (values: OtpSchemaType) => {
    if (!otpToken) return

    try {
      const response = await verifyCode(values, otpToken, "email_verification")

      // Field errors (if any from validation_error)
      if ("errors" in response) {
        applyFieldErrors(
          form,
          response.errors as { field: string; message: string }[] | undefined
        )
        return
      }

      // Successful verification
      if ("token" in response && response.token) {
        const user = await fetchAndSetUser(response.token)
        if (user) {
          toast.success(t("signupSuccess") || "Signup successful")
          router.push(
            user.role === "ADMIN" ? "/dashboard/admin" : "/dashboard/patient"
          )
        }
        return
      }

      // Fallback
      toast.error(t(response.code) || "Invalid OTP")
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "OTP verification failed"
      )
    }
  }

  const { renderOtp } = useOtp({
    otpToken,
    title: t("signupTitle"),
    description: t("signupDescription"),
    buttonText: t("verifyOtp"),
    onSubmit: onOtpSubmit,
    onBack: () => setOtpToken(null)
  })

  const otpView = renderOtp()
  if (otpView) return otpView

  return (
    <AuthLayout
      title={t("signupTitle")}
      description={t("signupDescription")}
      form={form}
      onSubmit={onSubmit}
      formId="signup-form"
      buttonText={t("signup-button")}
      footer={
        <div className="text-center text-slate-600 text-sm">
          <Link
            href="/login"
            className="font-medium text-primary hover:underline"
          >
            {t("switchToLogin")}
          </Link>
        </div>
      }
    >
      <AuthTabs form={form} />

      <FormInputField
        name="name"
        label={t("name")}
        placeHolder={t("namePlaceholder")}
        type="text"
        control={form.control}
        error={!!form.formState.errors.name}
      />

      <div className="grid grid-cols-2 gap-2">
        <FormInputField
          name="age"
          label={t("age")}
          type="number"
          placeHolder={t("agePlaceholder") || "Enter your age"}
          control={form.control}
          error={!!form.formState.errors.age}
        />

        <FormSelectField
          name="gender"
          id="gender"
          label={t("gender")}
          control={form.control}
          placeholder={t("genderPlaceholder") || "Select gender"}
          options={genderOptions}
          error={!!form.formState.errors.gender}
        />
      </div>

      <FormInputField
        name="password"
        label={t("password")}
        type="password"
        placeHolder={t("passwordPlaceholder")}
        control={form.control}
        error={!!form.formState.errors.password}
        resetLabel={t("forgotPassword")}
      />

      <FormInputField
        name="confirmPassword"
        label={t("confirmPassword")}
        type="password"
        placeHolder={t("confirmPasswordPlaceholder")}
        control={form.control}
        error={!!form.formState.errors.confirmPassword}
      />
    </AuthLayout>
  )
}

export default SignupFormTabs
