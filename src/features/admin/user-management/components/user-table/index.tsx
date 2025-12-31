"use client"

import type React from "react"
import { useTranslations } from "next-intl"

import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow
} from "@/shared/components/ui/table"
import { useUsersStore } from "@/stores/users-store"
import UserTableRow from "./user-table-row"

const UserTable: React.FC = () => {
  const t = useTranslations("AdminPage.userTable")
  const { users } = useUsersStore((s) => s)
  const hasFetched = useUsersStore((s) => s.hasFetched)

  if (users.length === 0 && hasFetched) {
    return (
      <div className="py-12 text-center text-muted-foreground">
        {t("noUsersFound")}
      </div>
    )
  }

  return (
    <div className="w-[calc(100vw-13vw)] overflow-x-auto rounded-lg border bg-card md:w-[calc(100vw-10vw)] lg:w-full">
      <Table className="w-full min-w-[900px] md:min-w-0">
        <TableHeader>
          <TableRow className="bg-muted/30">
            <TableHead className="whitespace-nowrap">{t("user")}</TableHead>
            <TableHead className="whitespace-nowrap">{t("contact")}</TableHead>
            <TableHead className="whitespace-nowrap">{t("age")}</TableHead>
            <TableHead className="whitespace-nowrap">{t("gender")}</TableHead>
            <TableHead className="whitespace-nowrap">{t("role")}</TableHead>
            <TableHead className="whitespace-nowrap">{t("status")}</TableHead>

            <TableHead className="whitespace-nowrap text-right">
              {t("actions")}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <UserTableRow key={user.id} user={user} />
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default UserTable
