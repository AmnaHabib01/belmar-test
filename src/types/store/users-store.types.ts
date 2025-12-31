import type {
  createUserAction,
  editUserAction,
  toggleUserStatusAction
} from "@/features/admin/user-management/actions"
import type { EditUserSchemaType } from "@/features/admin/user-management/validations/edit-user.schema"
import type { CreateUserSchemaType } from "@/features/admin/user-management/validations/create-user.schema"
import type { IUser } from "./auth-store.types"

export type FilterParams = {
  search: string
  role: IUser["role"] | "all"
  gender: IUser["gender"] | "all"
  isVerified: "all" | "true" | "false"
  isRevoked: "all" | "true" | "false"
}

interface UserFiltersState {
  filters: FilterParams
  setFilters: (filters: Partial<FilterParams>) => void
  resetFilters: () => void
}

interface UserListState {
  isLoading: boolean
  users: IUser[]
  page: number
  hasFetched: boolean
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
  setPage: (page: number) => void
}

interface UserStoreActions {
  // Fetch users
  fetchUsers: () => Promise<void>

  // Toggle user status
  toggleUserStatus: (
    userId: string,
    action: "revoke" | "activate"
  ) => Promise<Awaited<ReturnType<typeof toggleUserStatusAction>> | undefined>

  // Edit user
  editUser: (params: {
    userId: string
    values: EditUserSchemaType
  }) => Promise<Awaited<ReturnType<typeof editUserAction>> | undefined>

  // Create user
  createUser: (
    values: CreateUserSchemaType
  ) => Promise<Awaited<ReturnType<typeof createUserAction>> | undefined>
}

export type IUserStore = UserFiltersState & UserListState & UserStoreActions
