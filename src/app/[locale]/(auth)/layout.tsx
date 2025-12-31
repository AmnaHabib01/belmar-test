import { redirect } from "@/i18n/navigation"
import { getAuthToken } from "@/lib/cookies"
import { getLocale } from "next-intl/server"
import type React from "react"

const AuthRootLayout: React.FC<{ children: React.ReactNode }> = async ({
  children
}) => {
  const [token, locale] = await Promise.all([getAuthToken(), getLocale()])

  if (token) {
    redirect({ href: "/dashboard/patient", locale: locale || "en" })
    return
  }

  return children
}

export default AuthRootLayout
