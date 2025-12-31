"use client"

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/shared/components/ui/tabs"
import { FormInputField, FormPhoneInput } from "@/shared/components/form"
import { useTranslations } from "next-intl"
import type React from "react"
import { useEffect, useState } from "react"
import type { Path, UseFormReturn } from "react-hook-form"

type AuthFormShape = {
  email?: string
  phone?: string
}

interface AuthTabsProps<T extends AuthFormShape> {
  form: UseFormReturn<T>
}

const AuthTabs = <T extends AuthFormShape>({
  form
}: AuthTabsProps<T>): React.ReactElement => {
  const t = useTranslations("AuthPage")
  const [tab, setTab] = useState<"email" | "phone">("email")

  /* Clearing fields on switch */
  useEffect(() => {
    if (tab === "email") {
      form.setValue("phone" as Path<T>, undefined as never)
      form.clearErrors("phone" as Path<T>)
    } else {
      form.setValue("email" as Path<T>, undefined as never)
      form.clearErrors("email" as Path<T>)
    }
  }, [tab, form])

  return (
    <Tabs
      value={tab}
      onValueChange={(value: string) => setTab(value as "email" | "phone")}
    >
      <TabsList className="mb-6 grid w-full grid-cols-2">
        <TabsTrigger value="email">{t("email")}</TabsTrigger>
        <TabsTrigger value="phone">{t("phone")}</TabsTrigger>
      </TabsList>

      <TabsContent value="email" className="mt-0 space-y-0">
        <FormInputField
          name={"email" as Path<T>}
          label={t("emailAddress")}
          placeHolder={t("emailPlaceholder")}
          type="email"
          control={form.control}
          error={!!form.formState.errors.email}
        />
      </TabsContent>

      <TabsContent value="phone" className="mt-0 space-y-0">
        <FormPhoneInput
          name={"phone" as Path<T>}
          label={t("phoneNumber")}
          control={form.control}
          error={!!form.formState.errors.phone}
        />
      </TabsContent>
    </Tabs>
  )
}

export default AuthTabs
