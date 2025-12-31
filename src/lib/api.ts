import type { ApiRoutes } from "@/types/api"
import { hc } from "hono/client"

export const api = hc<ApiRoutes>(process.env.NEXT_PUBLIC_SERVER_URL || "")
