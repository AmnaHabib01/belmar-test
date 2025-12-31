"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription
} from "@/shared/components/ui/card"
import {
  Avatar,
  AvatarImage,
  AvatarFallback
} from "@/shared/components/ui/avatar"
import { Button } from "@/shared/components/ui/button"

import { getInitials } from "@/lib/utils"
import { useAuthStore } from "@/stores/auth-store"
import ProfilePictureDialog from "./ProfilePictureDialog"

const ProfilePicture = () => {
  const t = useTranslations("Dashboard.profilePicture")
  const user = useAuthStore((s) => s.user)
  const initials = getInitials(user?.name)
  const [open, setOpen] = useState(false)

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>{t("cardTitle")}</CardTitle>
          <CardDescription>{t("cardDescription")}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="flex flex-col items-center gap-6 md:flex-row">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user?.profilePic ?? ""} />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>

            <div className="space-y-2">
              <Button variant="outline" onClick={() => setOpen(true)}>
                {t("uploadButton")}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <ProfilePictureDialog open={open} onOpenChange={setOpen} />
    </>
  )
}

export default ProfilePicture
