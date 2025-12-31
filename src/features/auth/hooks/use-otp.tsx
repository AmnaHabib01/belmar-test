"use client"

import { useCallback } from "react"

import OtpForm from "../components/OtpForm"
import type { OtpSchemaType } from "@/shared/schema"

interface UseOtpParams {
  otpToken: string | null
  title: string
  description?: string
  buttonText: string
  onSubmit: (values: OtpSchemaType) => Promise<void> | void
  onBack: () => void
}

export const useOtp = ({
  otpToken,
  title,
  description,
  buttonText,
  onSubmit,
  onBack
}: UseOtpParams) => {
  const renderOtp = useCallback(() => {
    if (!otpToken) return null

    return (
      <OtpForm
        title={title}
        description={description}
        buttonText={buttonText}
        onSubmit={onSubmit}
        formId="otp-form"
        footer={
          <div className="text-center text-slate-600 text-sm">
            <button
              type="button"
              onClick={onBack}
              className="font-medium text-primary hover:underline"
            >
              Back
            </button>
          </div>
        }
      />
    )
  }, [otpToken, title, description, buttonText, onSubmit, onBack])

  return {
    renderOtp
  }
}
