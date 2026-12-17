export interface User {
  email: string
  name: string
}

export interface LoginResult {
  token: string
  user: User
}