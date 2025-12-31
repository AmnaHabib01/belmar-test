"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"
import type React from "react"
import { useForm } from "react-hook-form"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/shared/components/ui/dialog"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot
} from "@/shared/components/ui/input-otp"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/shared/components/ui/form"
import { type OtpSchemaType, useOtpSchema } from "@/shared/schema"
import { SubmitButton } from "@/shared/components/form"

interface OtpDialogFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  buttonText: string
  onSubmit: (values: OtpSchemaType) => void
  footer?: React.ReactNode
}

const OtpDialogForm: React.FC<OtpDialogFormProps> = ({
  open,
  onOpenChange,
  title,
  description,
  buttonText,
  onSubmit,
  footer
}) => {
  const t = useTranslations("AuthPage")
  const otpSchema = useOtpSchema()

  const form = useForm<OtpSchemaType>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: "" }
  })

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        form.reset()
        onOpenChange(state)
      }}
    >
      <DialogContent className="max-w-sm space-y-4">
        <DialogHeader>
          <DialogTitle className="font-semibold text-lg">{title}</DialogTitle>
          {description && (
            <DialogDescription className="text-slate-600 text-sm">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>

        <Form {...form}>
          <form
            id="otp-form"
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="font-medium">{t("otpLabel")}</FormLabel>
                  <FormControl>
                    <InputOTP
                      maxLength={6}
                      {...field}
                      inputMode="numeric"
                      pattern="[0-9]*"
                      onInput={(e) => {
                        const target = e.target as HTMLInputElement
                        target.value = target.value.replace(/\D/g, "")
                        field.onChange(target.value)
                      }}
                    >
                      <InputOTPGroup className="mx-auto">
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>
                  <FormMessage className="text-red-600 text-xs" />
                </FormItem>
              )}
            />
          </form>
        </Form>

        <SubmitButton
          type="submit"
          form="otp-form"
          className="w-full"
          disabled={form.formState.isSubmitting}
        >
          {buttonText}
        </SubmitButton>

        {footer && (
          <DialogFooter>
            <div className="w-full text-center">{footer}</div>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default OtpDialogForm
