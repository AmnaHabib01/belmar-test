"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { UserX, UserPlus } from "lucide-react"
import SearchFilters from "../components/SearchFilters"
import UserTable from "../components/user-table"
import Pagination from "@/shared/components/Pagination"
import Loader from "@/shared/components/Loader"
import { Button } from "@/shared/components/ui/button"
import CreateUserDialog from "../components/CreateUserDialog"
import { useUsersStore } from "@/stores/users-store"

const Users: React.FC = () => {
  const t = useTranslations("AdminPage.users")
  const tActions = useTranslations("AdminPage.actions")
  const [createDialogOpen, setCreateDialogOpen] = useState(false)

  const users = useUsersStore((s) => s.users)
  const isLoading = useUsersStore((s) => s.isLoading)
  const meta = useUsersStore((s) => s.meta)
  const page = useUsersStore((s) => s.page)
  const hasFetched = useUsersStore((s) => s.hasFetched)
  const setPage = useUsersStore((s) => s.setPage)
  const fetchUsers = useUsersStore((s) => s.fetchUsers)

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  return (
    <>
      <div className="mx-auto w-full max-w-7xl space-y-5 px-2 py-4 sm:px-4">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-bold text-lg text-secondary-foreground tracking-tight md:text-xl">
              {t("title")}
            </h1>
            <p className="text-muted-foreground text-sm md:text-base">
              {t("subtitle")}
            </p>
          </div>
          <Button onClick={() => setCreateDialogOpen(true)} className="w-auto">
            <UserPlus className="h-4 w-4" />
            {tActions("createUser")}
          </Button>
        </div>

        {/* Filters - Stack vertically on mobile */}
        <div>
          <SearchFilters />
        </div>

        {/* Content */}
        {isLoading || (!hasFetched && users.length === 0) ? (
          <div className="flex justify-center py-24">
            <Loader className="h-10 w-10 text-primary/40" />
          </div>
        ) : users.length === 0 ? (
          <div className="border-t border-dashed py-20 text-center">
            <UserX className="mx-auto mb-4 h-12 w-12 text-muted-foreground/30" />
            <p className="text-muted-foreground">{t("noUsers.title")}</p>
          </div>
        ) : (
          <>
            {/* Table - Horizontal scroll on mobile only */}
            <div className="border-muted/50 border-t">
              <UserTable />
            </div>

            {/* Pagination */}
            {meta.totalPages > 1 && (
              <div className="flex justify-center pt-4 md:pt-6">
                <Pagination
                  currentPage={page}
                  totalPages={meta.totalPages}
                  onPageChange={setPage}
                />
              </div>
            )}
          </>
        )}
      </div>

      <CreateUserDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
      />
    </>
  )
}

export default Users
