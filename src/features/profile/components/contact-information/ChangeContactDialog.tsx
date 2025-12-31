"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"
import type React from "react"
import { useForm } from "react-hook-form"
import type { z } from "zod"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from "@/shared/components/ui/dialog"

import {
  useUpdateEmailSchema,
  useUpdatePhoneSchema
} from "@/features/profile/validations/update-contact.schema"
import {
  FormInputField,
  FormPhoneInput,
  SubmitButton
} from "@/shared/components/form"
import { Button } from "@/shared/components/ui/button"
import { Form } from "@/shared/components/ui/form"
import type { updateContact } from "../../actions"
import { toast } from "sonner"

interface ChangeContactDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  variant: "EMAIL" | "PHONE"
  onSubmit: (values: { contact: string }) => Promise<{
    code?: Awaited<ReturnType<typeof updateContact>>["code"]
    success: boolean
  }>
}

const ChangeContactDialog: React.FC<ChangeContactDialogProps> = ({
  open,
  onOpenChange,
  variant,
  onSubmit
}) => {
  const t = useTranslations("Dashboard.contactInfo.dialog")
  const t2 = useTranslations("Dashboard.contactInfo")
  const updateEmailSchema = useUpdateEmailSchema()
  const updatePhoneSchema = useUpdatePhoneSchema()

  const schema = variant === "EMAIL" ? updateEmailSchema : updatePhoneSchema

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { contact: "" }
  })

  const handleSubmit = async (values: z.infer<typeof schema>) => {
    const res = await onSubmit(values)

    if (res.success) {
      onOpenChange(false)
      form.reset()
      return
    }

    if (!res.code) return toast.error(t2("failed_to_update_contact"))

    const isFieldError =
      (variant === "EMAIL" &&
        (res.code === "email_taken" || res.code === "same_email")) ||
      (variant === "PHONE" &&
        (res.code === "phone_taken" || res.code === "same_phone"))

    if (isFieldError) {
      form.setError("contact", {
        message: t2(res.code)
      })
      return
    }

    toast.error(t2(res.code || "failed_to_update_contact"))
  }

  const label = variant === "EMAIL" ? t("newEmailLabel") : t("newPhoneLabel")
  const placeholder =
    variant === "EMAIL" ? t("newEmailPlaceholder") : t("newPhonePlaceholder")

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        if (!state) form.reset()
        onOpenChange(state)
      }}
    >
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>
            {variant === "EMAIL"
              ? t("changeEmailTitle")
              : t("changePhoneTitle")}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="mt-4 space-y-6"
          >
            {variant === "EMAIL" ? (
              <FormInputField
                name="contact"
                label={label}
                placeHolder={placeholder}
                type="email"
                control={form.control}
                error={!!form.formState.errors.contact}
              />
            ) : (
              <FormPhoneInput
                name="contact"
                control={form.control}
                label={label}
                placeholder={placeholder}
              />
            )}

            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                {t("cancel")}
              </Button>
              <SubmitButton
                type="submit"
                isSubmitting={form.formState.isSubmitting}
                disabled={!form.formState.isDirty}
              >
                {t("update")}
              </SubmitButton>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default ChangeContactDialog
