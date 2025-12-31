import type React from "react"
import { getAuthToken, removeAuthToken } from "@/lib/cookies"
import { InitializeAuthProvider } from "@/providers/InitializeAuthProvider"
import { getUser } from "@/features/auth/actions"
import DashboardSidebar from "@/features/dashboard/components/DashboardSidebar"
import DashboardHeader from "@/features/dashboard/components/DashboardHeader"

type DashboardRootLayoutProps = {
  children: React.ReactNode
}

const DashboardRootLayout = async ({ children }: DashboardRootLayoutProps) => {
  const token = await getAuthToken()

  if (!token) {
    await removeAuthToken()
    return
  }

  const response = await getUser(token)
  if (!(response.success && response.user)) {
    await removeAuthToken()
    return
  }

  return (
    <InitializeAuthProvider user={response.user} token={token}>
      <div className="flex h-screen overflow-hidden">
        <DashboardSidebar isPatient={response.user.role === "PATIENT"} />

        <main className="flex h-screen flex-1 flex-col">
          <DashboardHeader />
          <div className="flex-1 overflow-y-auto p-4 md:p-6">{children}</div>
        </main>
      </div>
    </InitializeAuthProvider>
  )
}

export default DashboardRootLayout
