"use server"

import { api } from "@/lib/api"
import type { EditUserSchemaType } from "./validations/edit-user.schema"
import type { IUser } from "@/types/store"
import type { CreateUserSchemaType } from "./validations/create-user.schema"

export const fetchUsersAction = async ({
  search = "",
  role = "all",
  gender = "all",
  isVerified = "all",
  isRevoked = "all",
  page = 1,
  limit = 10,
  token
}: {
  search?: string
  role?: IUser["role"] | "all"
  gender?: IUser["gender"] | "all"
  isVerified?: "all" | "true" | "false"
  isRevoked?: "all" | "true" | "false"
  page?: number
  limit?: number
  token: string
}) => {
  if (!token) {
    throw new Error("Authentication required")
  }

  const query: Record<string, string | boolean> = {
    page: String(page),
    limit: String(limit)
  }

  if (search.trim()) query.search = search.trim()
  if (role !== "all") query.role = role
  if (gender !== "all") query.gender = gender

  if (isVerified !== "all") {
    query.isVerified = isVerified === "true"
  }

  if (isRevoked !== "all") {
    query.isRevoked = isRevoked === "true"
  }

  try {
    const response = await api.admin.users.$get(
      { query },
      {
        headers: { authorization: `Bearer ${token}` }
      }
    )

    if (!response.ok) {
      const errorData = (await response.json().catch(() => ({}))) as {
        message?: string
      }
      throw new Error(
        errorData.message || `Failed to fetch users: ${response.status}`
      )
    }

    return response.json()
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }
    throw new Error("Failed to fetch users")
  }
}

/**
 * Toggle user status (revoke or activate).
 */
export const toggleUserStatusAction = async (
  userId: string,
  action: "revoke" | "activate",
  token: string
) => {
  // Route: /user/:userId/status
  const response = await api.admin.user[":userId"].status.$patch(
    {
      param: { userId },
      query: { action }
    },
    {
      headers: { authorization: `Bearer ${token}` }
    }
  )
  if (!response.ok) {
    const errorData = (await response.json().catch(() => ({}))) as {
      message?: string
    }
    throw new Error(
      errorData.message || `Failed to ${action} user: ${response.status}`
    )
  }

  return await response.json()
}

/**
 * Update user profile details.
 */
export const editUserAction = async (
  userId: string,
  updates: EditUserSchemaType,
  token: string
) => {
  // Route: /user/:userId
  const response = await api.admin.user[":userId"].$put(
    {
      param: { userId },
      json: updates
    },
    {
      headers: { authorization: `Bearer ${token}` }
    }
  )
  if (!response.ok) {
    const errorData = (await response.json().catch(() => ({}))) as {
      message?: string
    }
    throw new Error(
      errorData.message || `Failed to edit user: ${response.status}`
    )
  }
  return await response.json()
}

/**
 * Create a new user account.
 * Note: Currently uses signup endpoint temporarily until backend route is ready
 */
export const createUserAction = async (
  data: CreateUserSchemaType,
  token: string 
) => {
  if (!token) {
    throw new Error("Authentication required")
  }

  const response = await api.admin.user.$post(
    {
      json: data
    },
    {
      headers: {
        authorization: `Bearer ${token}`
      }
    }
  )
  if (!response.ok) {
    const errorData = (await response.json().catch(() => ({}))) as {
      message?: string
    }
    throw new Error(
      errorData.message || `Failed to create user: ${response.status}`
    )
  }
  return await response.json()
}
