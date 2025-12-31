"use client"

import type React from "react"
import { MoreHorizontal, UserCheck, UserX, Pencil } from "lucide-react"
import { useTranslations } from "next-intl"
import { Button } from "@/shared/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/shared/components/ui/dropdown-menu"
import type { IUser as UserType } from "@/types/store/auth-store.types"

const hoverStates = {
  activate: "text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50",
  revoke: "text-destructive hover:text-destructive/90 hover:bg-destructive/10",
  edit: "text-primary hover:text-primary/90 hover:bg-primary/10"
}

interface UserActionsProps {
  user: UserType
  onEdit: (user: UserType) => void
  onToggle: (
    userId: string,
    username: string,
    action: "revoke" | "activate"
  ) => void
}

const UserActions: React.FC<UserActionsProps> = ({
  user,
  onEdit,
  onToggle
}) => {
  const t = useTranslations("AdminPage.revokeUsers")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {user.isRevoked ? (
          <DropdownMenuItem
            onClick={() => onToggle(user.id, user.name, "activate")}
            className={`flex items-center gap-2 ${hoverStates.activate}`}
          >
            <UserCheck className="h-4 w-4" /> {t("actions.activate")}
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem
            onClick={() => onToggle(user.id, user.name, "revoke")}
            className={`flex items-center gap-2 ${hoverStates.revoke}`}
          >
            <UserX className="h-4 w-4" /> {t("actions.revoke")}
          </DropdownMenuItem>
        )}
        <DropdownMenuItem
          onClick={() => onEdit(user)}
          className={`flex items-center gap-2 ${hoverStates.edit}`}
        >
          <Pencil className="h-4 w-4" /> {t("actions.edit")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default UserActions
