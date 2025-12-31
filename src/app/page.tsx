import { redirect } from "@/i18n/navigation"
import { getLocale } from "next-intl/server"

export default async function HomePage() {
  const locale = await getLocale()

  redirect({ href: "/login", locale: locale || "en" })
  return null
}
