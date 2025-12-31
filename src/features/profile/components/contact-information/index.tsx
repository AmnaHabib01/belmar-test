"use client"

import { useTranslations } from "next-intl"
import { useState } from "react"
import { Mail, Phone } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/shared/components/ui/card"
import { Button } from "@/shared/components/ui/button"
import { useAuthStore } from "@/stores/auth-store"
import ChangeContactDialog from "./ChangeContactDialog"
import OtpDialog from "./OtpDialogForm"
import { toast } from "sonner"
import type { OtpSchemaType } from "@/shared/schema"
import {
  cancelContactUpdate,
  updateContact,
  verifyContact
} from "../../actions"

const ContactInformation = () => {
  const t = useTranslations("Dashboard.contactInfo")
  const user = useAuthStore((s) => s.user)
  const setUser = useAuthStore((s) => s.setUser)
  const token = useAuthStore((s) => s.token)
  const [otpToken, setOtpToken] = useState<string | null>(null)
  const [selectedContact, setSelectedContact] = useState<
    "EMAIL" | "PHONE" | null
  >(null)
  const [identifier, setIdentifier] = useState<string>("")
  const [pendingIdentifierType, setPendingIdentifierType] = useState<
    "email" | "phone" | null
  >(null)

  const handleSubmit = async (values: {
    contact: string
  }): Promise<
    | { success: true }
    | {
      success: false
      code?: Awaited<ReturnType<typeof updateContact>>["code"]
    }
  > => {
    try {
      if (!selectedContact) return { success: false }

      const identifierType = selectedContact === "EMAIL" ? "email" : "phone"
      setIdentifier(values.contact)
      setPendingIdentifierType(identifierType)

      const res = await updateContact(identifierType, values.contact, token || "")

      if (res.success) {
        setOtpToken(res.otpToken)

        return { success: true }
      }
      return { success: false, code: res.code }
    } catch (error) {
      console.error(error)
      toast.error(t("failed_to_update_contact"))
      return { success: false }
    }
  }

  const handleOtpSubmit = async (values: OtpSchemaType) => {
    try {
      if (!otpToken) return

      if (!pendingIdentifierType) {
        toast.error(t("failed_to_update_contact"))
        return
      }

      const res = await verifyContact(
        otpToken,
        values.otp,
        pendingIdentifierType,
        identifier,
        token
      )

      if (res.success) {
        toast.success(t(res.code))
        if (user)
          setUser({
            ...user,
            [pendingIdentifierType]: identifier
          })

        setOtpToken(null)
        setPendingIdentifierType(null)
      } else {
        toast.error(t(res.code ?? "failed_to_update_contact"))
      }
    } catch (error) {
      console.error(error)
      toast.error(t("failed_to_update_contact"))
    }
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>{t("title")}</CardTitle>
          <CardDescription>{t("description")}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Email Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 opacity-70" />
              <div className="flex flex-col">
                <span className="font-medium text-sm">{t("emailLabel")}</span>
                <span className="text-muted-foreground text-sm">
                  {user?.email || t("notSet")}
                </span>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedContact("EMAIL")}
            >
              {t("edit")}
            </Button>
          </div>

          {/* Mobile Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 opacity-70" />
              <div className="flex flex-col">
                <span className="font-medium text-sm">{t("phoneLabel")}</span>
                <span className="text-muted-foreground text-sm">
                  {user?.phone || t("notSet")}
                </span>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedContact("PHONE")}
            >
              {t("edit")}
            </Button>
          </div>
        </CardContent>
      </Card>

      <ChangeContactDialog
        open={!!selectedContact}
        onOpenChange={(state) => !state && setSelectedContact(null)}
        variant={selectedContact ? selectedContact : "EMAIL"}
        onSubmit={handleSubmit}
      />

      <OtpDialog
        open={!!otpToken}
        onOpenChange={(state) => {
          if (!state) {
            if (token) {
              cancelContactUpdate(token)
            }
            setOtpToken(null)
            setPendingIdentifierType(null)
          }
        }}
        title={t("otpTitle")}
        description={t("otpDescription", {
          identifier
        })}
        buttonText={t("otpButton")}
        onSubmit={handleOtpSubmit}
      />
    </>
  )
}

export default ContactInformation
