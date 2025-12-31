import { verifyResetToken } from "@/features/auth/actions"
import ResetPasswordPage from "@/features/auth/pages/ResetPassword"
import { redirect } from "@/i18n/navigation"
import { getLocale } from "next-intl/server"
import type React from "react"

interface ResetPasswordProps {
  searchParams: Promise<{
    token: string
  }>
}

const ResetPassword: React.FC<ResetPasswordProps> = async ({
  searchParams
}) => {
  const locale = await getLocale()
  const { token } = await searchParams

  if (!token) {
    redirect({ href: "/login", locale: locale || "en" })
  }
  const response = await verifyResetToken(token)
  if (!response.success) {
    redirect({ href: "/login", locale: locale || "en" })
  }

  return <ResetPasswordPage token={token} />
}

export default ResetPassword
