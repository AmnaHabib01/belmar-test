import type { IUser } from "@/types/store/auth-store.types"
import { TableRow, TableCell } from "@/shared/components/ui/table"
import {
  Avatar,
  AvatarImage,
  AvatarFallback
} from "@/shared/components/ui/avatar"
import type React from "react"
import { Badge } from "@/shared/components/ui/badge"
import UserActions from "./UserActions"
import { useTranslations } from "next-intl"
import { useState } from "react"
import EditUser from "./EditUser"
import ConfirmationDialogs from "@/shared/components/ConfirmationDialog"
import { useUsersStore } from "@/stores/users-store"
interface UserTableRowProps {
  user: IUser
}

const hoverStates = {
  row: "hover:bg-muted/30 transition-colors",
  verified:
    "bg-green-500/10 text-green-600 dark:text-green-500 border-green-500/20",
  unverified: "bg-destructive/10 text-destructive border-destructive/20",
  revoked: "bg-destructive/10 text-destructive border-destructive/20"
}

const UserTableRow: React.FC<UserTableRowProps> = ({ user }) => {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [isConfirmationDialogOpen, setIsConfirmationDialogOpen] =
    useState(false)
  const t = useTranslations("AdminPage.revokeUsers")
  const toggleUserStatus = useUsersStore((s) => s.toggleUserStatus)
  const isLoading = useUsersStore((state) => state.isLoading)
  return (
    <>
      <TableRow key={user.id} className={hoverStates.row}>
        <TableCell className="whitespace-nowrap">
          <div className="flex items-center gap-2 md:gap-3">
            <Avatar className="h-8 w-8 shrink-0 border md:h-10 md:w-10">
              <AvatarImage src={user.profilePic || undefined} alt={user.name} />
              <AvatarFallback className="bg-primary/10 font-medium text-primary/70 text-xs md:text-sm">
                {user.name.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="truncate font-medium text-sm md:text-base">
                {user.name}
              </div>
            </div>
          </div>
        </TableCell>
        <TableCell className="whitespace-nowrap">
          <div className="space-y-0.5 text-xs md:space-y-1 md:text-sm">
            {user.email && (
              <div className="max-w-[120px] truncate md:max-w-none">
                {user.email}
              </div>
            )}
            {user.phone && (
              <div className="max-w-[120px] truncate text-muted-foreground md:max-w-none">
                {user.phone}
              </div>
            )}
          </div>
        </TableCell>
        <TableCell className="whitespace-nowrap text-sm md:text-base">
          {user.age}
        </TableCell>
        <TableCell className="whitespace-nowrap">
          <Badge variant="outline" className="text-xs capitalize">
            {user.gender}
          </Badge>
        </TableCell>
        <TableCell className="whitespace-nowrap">
          <Badge
            variant={user.role === "ADMIN" ? "default" : "secondary"}
            className="text-xs"
          >
            {user.role}
          </Badge>
        </TableCell>
        <TableCell className="whitespace-nowrap">
          <div className="flex flex-col gap-1">
            {user.isVerified ? (
              <Badge className={`${hoverStates.verified} w-fit text-xs`}>
                {t("status.verified")}
              </Badge>
            ) : (
              <Badge className={`${hoverStates.unverified} w-fit text-xs`}>
                {t("status.pending")}
              </Badge>
            )}
            {user.isRevoked && (
              <Badge className={`${hoverStates.revoked} w-fit text-xs`}>
                {t("status.revoked")}
              </Badge>
            )}
          </div>
        </TableCell>

        <TableCell className="whitespace-nowrap text-right">
          <UserActions
            user={user}
            onEdit={() => setIsEditDialogOpen(true)}
            onToggle={() => setIsConfirmationDialogOpen(true)}
          />
        </TableCell>
      </TableRow>

      <EditUser
        user={user}
        onClose={() => setIsEditDialogOpen(false)}
        open={isEditDialogOpen}
      />
      <ConfirmationDialogs
        title={t(
          user.isRevoked
            ? "dialogs.activateConfirmation.title"
            : "dialogs.revokeConfirmation.title"
        )}
        description={t(
          user.isRevoked
            ? "dialogs.activateConfirmation.description"
            : "dialogs.revokeConfirmation.description",
          { user: user.name }
        )}
        open={isConfirmationDialogOpen}
        onClose={() => setIsConfirmationDialogOpen(false)}
        onConfirm={async () => {
          const res = await toggleUserStatus(
            user.id,
            user.isRevoked ? "activate" : "revoke"
          )
          if (res?.success) {
            setIsConfirmationDialogOpen(false)
          }
        }}
        loading={isLoading}
      />
    </>
  )
}

export default UserTableRow
