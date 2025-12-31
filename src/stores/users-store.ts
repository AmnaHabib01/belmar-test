import { create } from "zustand"
import { toast } from "sonner"
import { useAuthStore } from "@/stores/auth-store"
import {
  fetchUsersAction,
  toggleUserStatusAction,
  createUserAction,
  editUserAction
} from "@/features/admin/user-management/actions"
import type { IUserStore } from "@/types/store/users-store.types"
import type { EditUserSchemaType } from "@/features/admin/user-management/validations/edit-user.schema"
import type { CreateUserSchemaType } from "@/features/admin/user-management/validations/create-user.schema"
import { getErrorMessage } from "@/lib/helpers"
import { DEFAULT_FILTERS } from "@/features/admin/user-management/constants"

export const useUsersStore = create<IUserStore>((set, get) => ({
  // Filter state
  filters: DEFAULT_FILTERS,
  isLoading: false,
  users: [],
  page: 1,
  hasFetched: false,
  meta: {
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1
  },

  setFilters: (newFilters) => {
    set((state) => {
      const updatedFilters = { ...state.filters, ...newFilters }
      // Reset page to 1 when filters change
      if (JSON.stringify(updatedFilters) !== JSON.stringify(state.filters)) {
        return {
          filters: updatedFilters,
          page: 1
        }
      }
      return { filters: updatedFilters }
    })
    // Automatically fetch users when filters change
    get().fetchUsers()
  },
  resetFilters: () => {
    set({ filters: DEFAULT_FILTERS })
    get().fetchUsers()
  },

  // User list state
  setPage: (page) => {
    set({ page })
    // Automatically fetch users when page changes
    get().fetchUsers()
  },

  // Actions
  fetchUsers: async () => {
    const { token } = useAuthStore.getState()
    if (!token) {
      set({ isLoading: false, hasFetched: true })
      return
    }

    const state = get()
    set({ isLoading: true })

    try {
      console.log("FETCHING USERS")
      const res = await fetchUsersAction({
        search: state.filters.search,
        role: state.filters.role,
        gender: state.filters.gender,
        isVerified: state.filters.isVerified,
        isRevoked: state.filters.isRevoked,
        page: state.page,
        limit: 10,
        token
      })
      console.log(res)

      if (res.success && res.users && res.meta) {
        const totalPages = Math.ceil(res.meta.total / res.meta.limit)
        set({
          users: res.users,
          meta: {
            total: res.meta.total,
            page: res.meta.page,
            limit: res.meta.limit,
            totalPages
          },
          hasFetched: true
        })
      } else {
        set({
          users: [],
          meta: {
            total: 0,
            page: 1,
            limit: 10,
            totalPages: 1
          },
          hasFetched: true
        })
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to fetch users"
      toast.error(message)
      set({
        users: [],
        meta: {
          total: 0,
          page: 1,
          limit: 10,
          totalPages: 1
        },
        hasFetched: true
      })
    } finally {
      set({ isLoading: false })
    }
  },

  toggleUserStatus: async (userId: string, action: "revoke" | "activate") => {
    const { token } = useAuthStore.getState()
    if (!token) return

    set({ isLoading: true })
    try {
      const res = await toggleUserStatusAction(userId, action, token)

      if (!res.success) {
        throw new Error(res.message || `Failed to ${action} user`)
      }

      toast.success(
        res.message ||
          `User ${action === "revoke" ? "revoked" : "activated"} successfully`
      )

      // Update local state immediately for better UX
      const newIsRevoked = action === "revoke"
      const currentUsers = get().users
      set({
        users: currentUsers.map((u) =>
          u.id === userId ? { ...u, isRevoked: newIsRevoked } : u
        )
      })

      // Refetch to ensure res is in sync with backend and respects current filters
      await get().fetchUsers()
      return res
    } catch (error) {
      const message =
        error instanceof Error ? error.message : `Failed to ${action} user`
      toast.error(message)
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  editUser: async ({
    userId,
    values
  }: {
    userId: string
    values: EditUserSchemaType
  }) => {
    const { token } = useAuthStore.getState()
    if (!token) return

    set({ isLoading: true })
    try {
      // Ensure age is a number (HTML number inputs can return strings)
      const updateres: EditUserSchemaType = {
        ...values,
        age: typeof values.age === "string" ? Number(values.age) : values.age
      }
      const res = await editUserAction(userId, updateres, token)

      if (!res.success) {
        throw new Error(res.message || "Failed to update user")
      }

      toast.success("User updated successfully")
      const state = get()
      if (res.user) {
        set({
          users: state.users.map((u) => (u.id === res.user?.id ? res.user : u))
        })
      }
      return res
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to update user"
      toast.error(message)
      throw error
    } finally {
      set({ isLoading: false })
    }
  },

  createUser: async (values: CreateUserSchemaType) => {
    const { token } = useAuthStore.getState()
    if (!token) return

    set({ isLoading: true })
    try {
      // Transform CreateUserSchemaType to match backend API (temporary until backend is updated)
      const payload: CreateUserSchemaType = {
        name: values.name,
        email: values.email ?? "",
        phone: values.phone ?? "",
        age: typeof values.age === "string" ? Number(values.age) : values.age,
        gender: values.gender ?? "other"
      }

      const res = await createUserAction(payload, token)

      if (res?.success && res.user) {
        toast.success("User created successfully")
        get().fetchUsers()
      } else {
        toast.error(res?.message || "Failed to create user")
      }
      return res
    } catch (err: unknown) {
      toast.error(getErrorMessage(err) || "Failed to create user")
      return
    } finally {
      set({ isLoading: false })
    }
  }
}))
