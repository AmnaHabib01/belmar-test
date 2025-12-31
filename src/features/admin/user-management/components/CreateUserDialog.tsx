"use client"

import { useTranslations } from "next-intl"
import type React from "react"
import { FormProvider, useForm, type Resolver } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import type { z } from "zod"

import {
  type CreateUserSchemaType,
  useCreateUserSchema
} from "../validations/create-user.schema"
import {
  FormInputField,
  FormPhoneInput,
  FormSelectField,
  SubmitButton
} from "@/shared/components/form"
import { Button } from "@/shared/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/shared/components/ui/dialog"
import { useUsersStore } from "@/stores/users-store"
import useGenderOptions from "@/features/auth/hooks/use-gender-options"
import { getCreateUserDefaults } from "../constants"

interface CreateUserDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const CreateUserDialog: React.FC<CreateUserDialogProps> = ({
  open,
  onOpenChange
}) => {
  const t = useTranslations("AdminPage.createUser")
  const tActions = useTranslations("AdminPage.actions")
  const createUserSchema = useCreateUserSchema()
  const genderOptions = useGenderOptions()

  type FormInput = z.input<ReturnType<typeof useCreateUserSchema>>

  const form = useForm<FormInput>({
    resolver: zodResolver(createUserSchema) as unknown as Resolver<FormInput>,
    defaultValues: getCreateUserDefaults
  })

  const createUser = useUsersStore((s) => s.createUser)
  const isSubmitting = form.formState.isSubmitting

  const handleSubmit = async (data: FormInput) => {
    const validatedData = createUserSchema.parse(data) as CreateUserSchemaType
    const res = await createUser(validatedData)
    if (res?.success) {
      form.reset(getCreateUserDefaults)
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("cardTitle")}</DialogTitle>
          <DialogDescription>{t("cardDescription")}</DialogDescription>
        </DialogHeader>

        <FormProvider {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <FormInputField
              name="name"
              label={`${t("fields.name")} *`}
              placeHolder={t("placeholders.name")}
              type="text"
              control={form.control}
              error={!!form.formState.errors.name}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormInputField
                name="age"
                type="number"
                label={`${t("fields.age")} *`}
                placeHolder={t("placeholders.age")}
                control={form.control}
                error={!!form.formState.errors.age}
              />

              <FormSelectField
                name="gender"
                id="gender"
                control={form.control}
                label={`${t("fields.gender")} *`}
                placeholder={t("placeholders.gender")}
                options={genderOptions}
                error={!!form.formState.errors.gender}
              />
            </div>

            <FormInputField
              name="email"
              type="email"
              label={t("fields.email")}
              placeHolder={t("placeholders.email")}
              control={form.control}
              error={!!form.formState.errors.email}
            />

            <FormPhoneInput
              name="phone"
              label={t("fields.phone")}
              placeholder={t("placeholders.phone")}
              control={form.control}
              error={!!form.formState.errors.phone}
            />

            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isSubmitting}
              >
                {tActions("cancel")}
              </Button>
              <SubmitButton
                type="submit"
                isSubmitting={isSubmitting}
                disabled={isSubmitting}
              >
                {t("submit")}
              </SubmitButton>
            </div>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  )
}

export default CreateUserDialog
