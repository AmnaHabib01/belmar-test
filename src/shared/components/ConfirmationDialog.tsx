"use client"

import type React from "react"
import { useTranslations } from "next-intl"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from "@/shared/components/ui/alert-dialog"

const buttonStyles = {
  cancel: "rounded-full bg-muted/50 border-none hover:bg-muted/70",
  destructive:
    "rounded-full bg-destructive/80 text-white hover:bg-destructive/90",
  primary: "rounded-full bg-primary/80 text-white hover:bg-primary/90"
}

interface ConfirmationDialogsProps {
  description?: string | React.ReactNode
  title?: string
  loading: boolean
  open: boolean
  cancelButtonText?: string
  confirmButtonText?: string
  confirmButtonVariant?: "destructive" | "primary"
  onClose: () => void
  onConfirm: () => void
}

const ConfirmationDialogs: React.FC<ConfirmationDialogsProps> = ({
  loading,
  onClose,
  onConfirm,
  open,
  title,
  description,
  cancelButtonText,
  confirmButtonText,
  confirmButtonVariant = "primary"
}) => {
  const t = useTranslations("AdminPage.confirmationDialog")

  const finalTitle = title ?? t("defaultTitle")
  const finalDescription = description ?? t("defaultDescription")
  const finalCancelText = cancelButtonText ?? t("defaultCancel")
  const finalConfirmText = confirmButtonText ?? t("defaultConfirm")

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent className="mx-4 max-w-[90vw] rounded-2xl border-none shadow-2xl sm:mx-auto sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle>{finalTitle}</AlertDialogTitle>
          <AlertDialogDescription>{finalDescription}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className={buttonStyles.cancel} disabled={loading}>
            {finalCancelText}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className={
              confirmButtonVariant === "destructive"
                ? buttonStyles.destructive
                : buttonStyles.primary
            }
            disabled={loading}
          >
            {finalConfirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default ConfirmationDialogs
