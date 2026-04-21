import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loadingAuth, setLoadingAuth] = useState(true)

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await fetch('/api/me.php', {
          credentials: 'include',
        })

        if (!res.ok) {
          setUser(null)
          return
        }

        const data = await res.json()

        if (data.ok) {
          setUser(data.user)
        } else {
          setUser(null)
        }
      } catch {
        setUser(null)
      } finally {
        setLoadingAuth(false)
      }
    }

    loadUser()
  }, [])

  async function logout() {
    try {
      await fetch('/api/logout.php', {
        method: 'POST',
        credentials: 'include',
      })
    } catch {
      // ignore
    } finally {
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loadingAuth,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}