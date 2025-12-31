"use client"

import { Button } from "@/shared/components/ui/button"
import { ADMIN_NAV_ITEMS, PATIENT_NAV_ITEMS } from "@/constants"
import { useRouter } from "@/i18n/navigation"
import { cn } from "@/lib/utils"
import { useAuthStore } from "@/stores/auth-store"
import { LogOut, Menu, X } from "lucide-react"
import { useLocale } from "next-intl"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useMemo, useState } from "react"

interface DashboardSidebarProps {
  isPatient: boolean
}

const DashboardSidebar: React.FC<DashboardSidebarProps> = ({ isPatient }) => {
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()

  const navItems = isPatient ? PATIENT_NAV_ITEMS : ADMIN_NAV_ITEMS
  const [open, setOpen] = useState(false)
  const logout = useAuthStore((s) => s.logout)

  const onLogout = () => {
    logout()
    router.push("/login")
  }

  const toggle = () => setOpen((v) => !v)
  const close = () => setOpen(false)

  const localizedItems = useMemo(
    () =>
      navItems.map((item) => ({
        ...item,
        href: `/${locale}/${item.href}`
      })),
    [navItems, locale]
  )

  /** Active state check */
  const isActive = (href: string) => {
    const localePrefix = `/${locale}`

    const cleanPath = pathname.startsWith(localePrefix)
      ? pathname.slice(localePrefix.length)
      : pathname

    const cleanHref = href.startsWith(localePrefix)
      ? href.slice(localePrefix.length)
      : href

    if (cleanPath === cleanHref) return true

    return false
  }

  return (
    <>
      {/* Mobile toggle */}
      <button
        type="button"
        aria-label="Toggle menu"
        onClick={toggle}
        className="fixed top-4 left-4 z-40 rounded-md bg-white p-2 shadow md:hidden"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/30 md:hidden"
          onClick={close}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-screen w-64 border-r bg-white transition-transform md:relative md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col p-4">
          {/* Logo */}
          <div className="mb-6 flex shrink-0 justify-center">
            <Image
              src="/logo.avif"
              width={150}
              height={47.5}
              alt="Logo"
              className="object-contain"
            />
          </div>

          {/* Scrollable Nav */}
          <div className="flex-1 space-y-1 overflow-y-auto">
            {localizedItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-4 py-2 text-sm transition-colors",
                    active
                      ? "bg-primary text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  )}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Logout (fixed bottom) */}
          <div className="shrink-0 border-t pt-4">
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 text-gray-700 hover:bg-gray-100"
              onClick={onLogout}
            >
              <LogOut size={18} />
              Logout
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default DashboardSidebar
