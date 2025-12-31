export const SESSION_TOKEN_KEY =
  process.env.SESSION_TOKEN_KEY || "session_token"

export const COOKIE_DEFAULT_CONFIG = {
  httpOnly: true,
  secure: true,
  sameSite: "strict",
  path: "/",
  maxAge: 7 * 24 * 60 * 60
} as const
