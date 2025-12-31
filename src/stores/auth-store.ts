import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { AuthState, IUser } from "@/types/store"
import { getUser } from "@/features/auth/actions"
import { removeAuthToken, setAuthToken } from "@/lib/cookies"

export const useIsAuthenticated = () => {
  const user = useAuthStore((s) => s.user)
  const token = useAuthStore((s) => s.token)
  return !!user && !!token
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,

      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),

      setAuth: (user, token) =>
        set({
          user,
          token
        }),

      fetchAndSetUser: async (token: string) => {
        try {
          const res = await getUser(token)

          if (res.success && res.user) {
            await setAuthToken(token)
            set({
              user: res.user as IUser,
              token
            })
            return res.user
          }

          get().logout()
          return null
        } catch {
          get().logout()
          return null
        }
      },

      logout: async () => {
        await removeAuthToken()
        set({
          user: null,
          token: null
        })
      }
    }),

    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token
      })
    }
  )
)
