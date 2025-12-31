export type IUser = {
  id: string
  name: string
  email: string | null
  phone: string | null
  profilePic: string | null
  age: number
  gender: "male" | "female" | "other"
  role: "PATIENT" | "ADMIN"
  isVerified: boolean | null
  isRevoked: boolean | null
  createdAt: string
  updatedAt: string
}

export interface AuthState {
  user: IUser | null
  token: string | null
  setUser: (user: IUser | null) => void
  setToken: (token: string | null) => void
  setAuth: (user: IUser, token: string) => void
  fetchAndSetUser: (token: string) => Promise<IUser | null>
  logout: () => void
}
