import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

interface User {
  name: string
  email: string
}

interface AuthContextValue {
  user: User | null
  signIn: (email: string) => void
  signOut: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      signIn: (email: string) =>
        setUser({
          email,
          name: email.split('@')[0].replace(/[._-]/g, ' ') || 'Trader',
        }),
      signOut: () => setUser(null),
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
