import { NextIntlClientProvider } from "next-intl"
import "./globals.css"
import { getLocale } from "next-intl/server"
import { Toaster } from "sonner"

type Props = {
  children: React.ReactNode
}

export default async function RootLayout({ children }: Props) {
  const locale = await getLocale()

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
        <Toaster position="top-right" />
      </body>
    </html>
  )
}
