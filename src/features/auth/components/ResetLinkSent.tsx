"use client"

import Image from "next/image"
import { CheckCircle2 } from "lucide-react"
import { Link } from "@/i18n/navigation"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/shared/components/ui/card"
import { useTranslations } from "next-intl"

interface ResetLinkSentProps {
  identifier: string
}

const ResetLinkSent: React.FC<ResetLinkSentProps> = ({ identifier }) => {
  const t = useTranslations("AuthPage")

  return (
    <div className="flex min-h-screen items-center justify-center p-4 py-16">
      <Card className="w-full max-w-md rounded-2xl border-0 shadow-xl">
        <CardHeader className="space-y-3">
          <Image src="/logo.avif" alt="App Logo" width={100} height={32} />

          <div className="flex items-center gap-2 text-green-600">
            <CheckCircle2 className="h-6 w-6" />
            <CardTitle className="font-semibold text-2xl text-slate-900">
              {t("reset_link_sent_title")}
            </CardTitle>
          </div>

          <CardDescription className="text-base text-slate-600">
            {t("reset_link_sent_description", {
              identifier
            })}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 font-medium text-white transition hover:opacity-90"
            >
              {t("reset_link_sent_go_to_login")}
            </Link>

            <Link
              href="/signup"
              className="text-center font-medium text-primary text-sm hover:underline"
            >
              {t("reset_link_sent_create_account")}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ResetLinkSent
