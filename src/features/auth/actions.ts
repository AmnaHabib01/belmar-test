"use server"

import { api } from "@/lib/api"
import type {
  ForgotPasswordSchemaType,
  LoginSchemaType,
  ResetPasswordSchemaType,
  SignupSchemaType
} from "./validations"
import type { OtpSchemaType } from "@/shared/schema"

/**
 * Login user via email or phone.
 */
export const login = async (data: LoginSchemaType) => {
  const payload = data.email
    ? { email: data.email, password: data.password }
    : { phone: data.phone, password: data.password }

  const response = await api.auth.login.$post({ json: payload })
  return await response.json()
}

/**
 * Create a new user account.
 */
export const signup = async (data: SignupSchemaType) => {
  const identifier = data.email ? { email: data.email } : { phone: data.phone }

  const response = await api.auth.signup.$post({
    json: {
      name: data.name,
      age:
        typeof data.age === "string" ? Number.parseInt(data.age, 10) : data.age,
      password: data.password,
      gender: data.gender,
      ...identifier
    }
  })
  return await response.json()
}

/**
 * Verify OTP for email or phone.
 */
export const verifyCode = async (
  data: OtpSchemaType,
  token: string,
  purpose: "email_verification" | "phone_verification" = "email_verification"
) => {
  const response = await api.auth["verify-otp"].$post({
    query: { token, purpose },
    json: { code: data.otp }
  })
  return await response.json()
}

/**
 * Fetch user info using Bearer token.
 */
export const getUser = async (token: string) => {
  const response = await api.auth.$get(undefined, {
    headers: {
      authorization: `Bearer ${token}`
    }
  })
  return await response.json()
}

/**
 * Request a password reset via email or phone.
 */
export const requestPasswordReset = async (data: ForgotPasswordSchemaType) => {
  const response = await api.auth["request-password-reset"].$patch({
    json: { email: data.email, phone: data.phone }
  })
  return await response.json()
}

/**
 * Verify password reset token.
 */
export const verifyResetToken = async (token: string) => {
  const response = await api.auth["verify-reset-token"].$patch({
    query: { token }
  })
  return await response.json()
}

/**
 * Reset user password after token verification.
 */
export const resetPassword = async (
  data: ResetPasswordSchemaType,
  token: string
) => {
  const response = await api.auth["reset-password"].$put({
    query: { token },
    json: { password: data.newPassword }
  })
  return await response.json()
}

/**
 * Logout user by invalidating the token.
 */
export const logout = async (token: string) => {
  const response = await api.auth.logout.$put(undefined, {
    headers: {
      authorization: `Bearer ${token}`
    }
  })
  return await response.json()
}
