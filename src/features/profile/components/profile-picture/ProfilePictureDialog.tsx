"use client"

import React, { useEffect } from "react"
import { useTranslations } from "next-intl"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogClose
} from "@/shared/components/ui/dialog"
import { Button } from "@/shared/components/ui/button"
import {
  Avatar,
  AvatarImage,
  AvatarFallback
} from "@/shared/components/ui/avatar"
import { getInitials } from "@/lib/utils"
import { useAuthStore } from "@/stores/auth-store"
import { Progress } from "@/shared/components/ui/progress"
import {
  PROFILE_PICTURE_ALLOWED_FILE_TYPES,
  PROFILE_PICTURE_MAX_FILE_SIZE
} from "@/lib/config"
import { updateProfile } from "../../actions"
import { toast } from "sonner"

interface ProfilePictureDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const ProfilePictureDialog: React.FC<ProfilePictureDialogProps> = ({
  open,
  onOpenChange
}) => {
  const t = useTranslations("Dashboard.profilePicture")
  const tProfile = useTranslations("Dashboard.profile")
  const user = useAuthStore((s) => s.user)
  const setUser = useAuthStore((s) => s.setUser)
  const token = useAuthStore((s) => s.token)
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const [preview, setPreview] = React.useState<string | null>(
    user?.profilePic ?? null
  )
  const [file, setFile] = React.useState<File | null>(null)
  const [loading, setLoading] = React.useState(false)
  const [progress, setProgress] = React.useState(0)
  const [error, setError] = React.useState<string | null>(null)

  const initials = getInitials(user?.name)
  const selectFile = () => fileInputRef.current?.click()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null)
    const selected = e.target.files?.[0]
    if (!selected) return

    if (selected.size > PROFILE_PICTURE_MAX_FILE_SIZE) {
      setError(t("fileTooLarge"))
      return
    }

    const allowed = PROFILE_PICTURE_ALLOWED_FILE_TYPES
    if (!allowed.includes(selected.type)) {
      setError(t("invalidType"))
      return
    }

    setPreview(URL.createObjectURL(selected))
    setFile(selected)
  }

  const handleChange = () => {
    if (!file) return

    setLoading(true)
    setProgress(0)
    setError(null)

    // TODO : Replace with actual file upload
    // Generating fake URL
    const fakeUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${(user?.name ?? "") + Date.now()}&size=400`

    let p = 0
    const interval = setInterval(() => {
      p += 10
      setProgress(p)

      if (p >= 100) {
        clearInterval(interval)

        // Calling updateProfile API
        setTimeout(async () => {
          try {
            const res = await updateProfile({ profilePic: fakeUrl }, token)

            if (res.success) {
              if (user) {
                setUser({
                  ...user,
                  profilePic: fakeUrl
                })
              }
              toast.success(
                t("profile_picture_updated_success") ||
                  "Profile picture updated successfully"
              )
              onOpenChange(false)
            } else if ("errors" in res) {
              const errorMessage =
                res.errors[0]?.message || "Failed to update profile picture"
              setError(errorMessage)
              toast.error(errorMessage)
            } else {
              toast.error(
                tProfile(res.code) || "Failed to update profile picture"
              )
            }
          } catch {
            const errorMessage =
              "An error occurred while updating your profile picture"
            toast.error(errorMessage)
            setError(errorMessage)
          } finally {
            setLoading(false)
          }
        }, 300)
      }
    }, 120)
  }

  useEffect(() => {
    if (!open) {
      setPreview(user?.profilePic ?? null)
      setFile(null)
      setError(null)
      setLoading(false)
      setProgress(0)
    }
  }, [open, user?.profilePic])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{t("dialogTitle")}</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center gap-4 py-4">
          <Avatar className="h-28 w-28">
            {preview ? (
              <AvatarImage src={preview} alt="Preview" />
            ) : (
              <AvatarFallback>{initials}</AvatarFallback>
            )}
          </Avatar>

          <input
            ref={fileInputRef}
            type="file"
            hidden
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
          />

          <Button variant="outline" onClick={selectFile} disabled={loading}>
            {t("chooseImage")}
          </Button>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          {loading && (
            <div className="w-full">
              <Progress value={progress} className="h-2" />
              <p className="mt-1 text-center text-muted-foreground text-xs">
                {t("uploading", { progress: String(progress) })}
              </p>
            </div>
          )}

          <p className="text-muted-foreground text-xs">{t("maxSizeNote")}</p>
        </div>

        <DialogFooter className="flex justify-between">
          <DialogClose asChild>
            <Button variant="secondary" disabled={loading}>
              {t("cancel")}
            </Button>
          </DialogClose>

          <Button onClick={handleChange} disabled={!file || loading}>
            {loading
              ? t("uploading", { progress: String(progress) })
              : t("upload")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default ProfilePictureDialog
