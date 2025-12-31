"use server"
import { api } from "@/lib/api"

/**
 * Update user's email or phone.
 */
export const updateContact = async (
  identifier: "email" | "phone",
  contact: string,
  sessionToken: string

) => {
   if (!sessionToken) {
   throw new Error("Session token is required")
 }
  // Type assertion needed due to TypeScript inference issue with intersection types in Docker build
  // biome-ignore lint/suspicious/noExplicitAny: Required for Docker build type inference issue
  const response = await (api as any).user.contact.$put(
    {
      json: {
        [identifier]: contact
      }
    },
    {
      headers: {
        authorization: `Bearer ${sessionToken}`
      }
    }
  )
  return await response.json()
}

/**
 * Cancel a pending contact (email/phone) update.
 */
export const cancelContactUpdate = async (sessionToken: string | null) => {
  // Type assertion needed due to TypeScript inference issue with intersection types in Docker build
  // biome-ignore lint/suspicious/noExplicitAny: Required for Docker build type inference issue
  const response = await (api as any).user.contact.cancel.$put(undefined, {
    headers: {
      authorization: `Bearer ${sessionToken}`
    }
  })
  return await response.json()
}

/**
 * Verify OTP for email or phone update.
 */
export const verifyContact = async (
  token: string,
  code: string,
  identifier: "email" | "phone",
  contact: string,
  sessionToken: string | null
) => {
  // Type assertion needed due to TypeScript inference issue with intersection types in Docker build
  // biome-ignore lint/suspicious/noExplicitAny: Required for Docker build type inference issue
  const response = await (api as any).user.contact["verify-otp"].$put(
    {
      query: {
        token,
        purpose:
          identifier === "email"
            ? "email_change_verification"
            : "phone_change_verification"
      },
      json: {
        code,
        [identifier]: contact
      }
    },
    {
      headers: {
        authorization: `Bearer ${sessionToken}`
      }
    }
  )
  return await response.json()
}

/**
 * Update user's password.
 */
export const updatePassword = async (
  currentPassword: string,
  newPassword: string,
  sessionToken: string | null
) => {
  // Type assertion needed due to TypeScript inference issue with intersection types in Docker build
  // biome-ignore lint/suspicious/noExplicitAny: Required for Docker build type inference issue
  const response = await (api as any).user.password.$put(
    {
      json: {
        currentPassword,
        newPassword
      }
    },
    {
      headers: {
        authorization: `Bearer ${sessionToken}`
      }
    }
  )
  return await response.json()
}

/**
 * Update user's profile.
 */
export const updateProfile = async (
  data: {
    name?: string
    age?: number
    gender?: "male" | "female" | "other"
    profilePic?: string
  },
  sessionToken: string | null
) => {
  // Type assertion needed due to TypeScript inference issue with intersection types in Docker build
  // biome-ignore lint/suspicious/noExplicitAny: Required for Docker build type inference issue
  const response = await (api as any).user.$put(
    {
      json: data
    },
    {
      headers: {
        authorization: `Bearer ${sessionToken}`
      }
    }
  )
  return await response.json()
}
