"use client"

import type React from "react"
import { useEffect } from "react"
import { useForm, FormProvider, type Resolver } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslations } from "next-intl"
import { User, UserCog } from "lucide-react"
import { toast } from "sonner"
import type { z } from "zod"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/shared/components/ui/dialog"
import { Button } from "@/shared/components/ui/button"
import {
  FormInputField,
  FormSelectField,
  SubmitButton
} from "@/shared/components/form"
import type { IUser as UserType } from "@/types/store/auth-store.types"
import { Badge } from "@/shared/components/ui/badge"
import {
  type EditUserSchemaType,
  useEditUserSchema
} from "../../../validations/edit-user.schema"
import { useUsersStore } from "@/stores/users-store"
import useGenderOptions from "@/features/auth/hooks/use-gender-options"

interface EditUserProps {
  user: UserType | null
  onClose: () => void
  open: boolean
}

const EditUser: React.FC<EditUserProps> = ({ user, onClose, open }) => {
  const t = useTranslations("AdminPage.revokeUsers")
  const tAuth = useTranslations("AuthPage")
  const tToast = useTranslations("AdminPage.toast")
  const editUserSchema = useEditUserSchema()
  const genderOptions = useGenderOptions()
  const editUser = useUsersStore((s) => s.editUser)

  type FormInput = z.input<ReturnType<typeof useEditUserSchema>>

  const Form = useForm<FormInput>({
    resolver: zodResolver(editUserSchema) as unknown as Resolver<FormInput>,
    defaultValues: {
      name: user?.name || "",
      age: user?.age ? String(user.age) : "",
      gender: (user?.gender as "male" | "female" | "other") || "male"
    }
  })

  useEffect(() => {
    if (user) {
      Form.reset({
        name: user.name || "",
        age: user.age ? String(user.age) : "",
        gender: (user.gender as "male" | "female" | "other") || "male"
      })
    }
  }, [user, Form])

  const { isDirty, isSubmitting } = Form.formState

  const handleSubmit = async (data: FormInput) => {
    if (!user) return

    try {
      // Schema transforms the data to EditUserSchemaType (age as number)
      const validatedData = editUserSchema.parse(data) as EditUserSchemaType
      const res = await editUser({ userId: user.id, values: validatedData })
      if (res?.success) {
        onClose()
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : tToast("updateUserError")
      toast.error(message)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="mx-4 w-full max-w-[90vw] overflow-hidden rounded-2xl border-none p-0 shadow-2xl sm:mx-auto sm:max-w-lg">
        {/* Header with gradient background */}
        <div className="bg-primary/10 p-4 sm:p-6">
          <DialogHeader className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <UserCog className="h-5 w-5 text-primary" />
              </div>
              <DialogTitle className="font-bold text-foreground text-lg sm:text-xl">
                {t("dialogs.edit.title")}
              </DialogTitle>
            </div>
            {user && (
              <DialogDescription className="flex items-center gap-2 text-xs sm:text-sm">
                <User className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">
                  {t("labels.editingUser")}
                </span>
                <Badge
                  variant="outline"
                  className="border-primary/40 font-medium text-xs"
                >
                  {user.name}
                </Badge>
              </DialogDescription>
            )}
          </DialogHeader>
        </div>

        {/* Form content */}
        <div className="p-4 sm:p-6">
          <FormProvider {...Form}>
            <form
              onSubmit={Form.handleSubmit(handleSubmit)}
              className="space-y-4 sm:space-y-6"
            >
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <FormInputField<FormInput>
                    name="name"
                    label={tAuth("name")}
                    type="text"
                    control={Form.control}
                    placeHolder={tAuth("namePlaceholder")}
                    error={!!Form.formState.errors.name}
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                  <div>
                    <FormInputField<FormInput>
                      name="age"
                      label={tAuth("age")}
                      type="number"
                      control={Form.control}
                      placeHolder={tAuth("agePlaceholder")}
                      error={!!Form.formState.errors.age}
                    />
                  </div>

                  <div>
                    <FormSelectField<FormInput>
                      id="gender"
                      name="gender"
                      label={tAuth("gender")}
                      control={Form.control}
                      options={genderOptions}
                    />
                  </div>
                </div>
              </div>

              {/* Form actions */}
              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end sm:pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={onClose}
                  disabled={isSubmitting}
                >
                  {t("dialogs.edit.cancel")}
                </Button>

                <SubmitButton
                  type="submit"
                  isSubmitting={isSubmitting}
                  disabled={isSubmitting || !isDirty}
                  isFullWidth
                  className="sm:w-auto"
                >
                  {t("dialogs.edit.save")}
                </SubmitButton>
              </div>
            </form>
          </FormProvider>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default EditUser
