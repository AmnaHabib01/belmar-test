import { SESSION_TOKEN_KEY } from "@/lib/config"
import { getLocale } from "next-intl/server"
import { cookies } from "next/headers"
import { redirect } from "@/i18n/navigation"

export async function GET() {
  const cookiesStore = await cookies()
  cookiesStore.delete(SESSION_TOKEN_KEY)

  const locale = await getLocale()
  redirect({ href: "/login", locale: locale || "en" })
}
