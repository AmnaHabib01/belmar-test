"use client"

import { createContext, useContext, useEffect } from "react"
import { useAuthStore } from "@/stores/auth-store"
import type { IUser } from "@/types/store"
import { redirect, usePathname } from "@/i18n/navigation"
import { useLocale } from "next-intl"

interface InitializeAuthProviderProps {
  user: IUser
  token: string | null
  children: React.ReactNode
}

const InitializeAuthContext = createContext(null)

export function InitializeAuthProvider({
  user,
  token,
  children
}: InitializeAuthProviderProps) {
  const setAuth = useAuthStore((s) => s.setAuth)
  const pathname = usePathname()
  const locale = useLocale()

  const isAdmin = pathname.startsWith("/dashboard/admin")
  const isPatient = pathname.startsWith("/dashboard/patient")

  useEffect(() => {
    if (user && token) {
      setAuth(user, token)
    }
  }, [user, token, setAuth])

  if (user.role === "ADMIN" && !isAdmin) {
    redirect({ href: "/dashboard/admin", locale: locale || "en" })
    return
  }
  if (user.role === "PATIENT" && !isPatient) {
    redirect({ href: "/dashboard/patient", locale: locale || "en" })
    return
  }

  return (
    <InitializeAuthContext.Provider value={null}>
      {children}
    </InitializeAuthContext.Provider>
  )
}

export const useInitializeAuth = () => useContext(InitializeAuthContext)
