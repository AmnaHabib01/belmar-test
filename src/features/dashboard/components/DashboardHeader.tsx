"use client"

import {
  Avatar,
  AvatarFallback,
  AvatarImage
} from "@/shared/components/ui/avatar"
import { Button } from "@/shared/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/shared/components/ui/dropdown-menu"
import { useRouter } from "@/i18n/navigation"
import { getInitials } from "@/lib/utils"
import { useAuthStore } from "@/stores/auth-store"
import { ChevronDown, LogOut, User } from "lucide-react"

const DashboardHeader: React.FC = () => {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const initials = getInitials(user?.name)

  return (
    <header className="sticky top-0 z-30 h-16 border-border border-b bg-card backdrop-blur-sm">
      <div className="flex h-full items-center justify-between px-4 md:px-6">
        {/* Left side spacer for mobile menu */}
        <div className="w-10 md:hidden" />

        {/* Right side */}
        <div className="ml-auto flex items-center gap-4">
          {/* User Menu */}
          {!!user && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 hover:bg-muted"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={user?.profilePic ?? ""}
                      alt={user?.name}
                    />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>

                  <span className="hidden font-medium text-sm sm:inline">
                    {user?.name ?? "User"}
                  </span>

                  <ChevronDown size={16} className="opacity-60" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem
                  onClick={() =>
                    router.push(
                      `/dashboard/${user.role === "PATIENT" ? "patient" : "admin"}/profile`
                    )
                  }
                >
                  <User size={16} className="mr-2" />
                  Profile Settings
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-destructive"
                >
                  <LogOut size={16} />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </header>
  )
}

export default DashboardHeader
