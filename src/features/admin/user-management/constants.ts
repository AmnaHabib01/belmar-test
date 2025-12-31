import type { FilterParams } from "@/types/store/users-store.types"
import type { CreateUserSchemaType } from "./validations/create-user.schema"

const defaultValues: CreateUserSchemaType = {
  name: "",
  email: "",
  phone: "",
  age: 0,
  gender: "other"
}

// Default filters for user management
export const DEFAULT_FILTERS: FilterParams = {
  search: "",
  role: "all",
  gender: "all",
  isVerified: "all",
  isRevoked: "all"
}

// Helper to get form default values for create user (age as string for form input)
export const getCreateUserDefaults = {
  ...defaultValues,
  age: "" as string | undefined
}

export default defaultValues
