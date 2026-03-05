import { createContext, useContext, useEffect, useState } from 'react'
import { getSupabase } from '../services/supabase'

const AuthContext = createContext<any>(null)

export function AuthProvider({ children }: any) {
  const supabase = getSupabase()

  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    async function init() {
      try {
        console.log("Iniciando auth...")

        const { data, error } = await supabase.auth.getSession()

        if (error) {
          console.error("Erro getSession:", error)
        }

        const sessionUser = data?.session?.user ?? null

        if (!mounted) return

        setUser(sessionUser)

        if (sessionUser) {
          console.log("Buscando profile...")

          const { data: profileData, error: profileError } =
            await supabase
              .from('profiles')
              .select('*')
              .eq('id', sessionUser.id)
              .maybeSingle()

          if (profileError) {
            console.error("Erro profile:", profileError)
          }

          if (mounted) {
            setProfile(profileData ?? null)
          }
        }

      } catch (err) {
        console.error("Erro geral:", err)
      } finally {
        if (mounted) {
          console.log("Finalizando loading")
          setLoading(false)
        }
      }
    }

    init()

    return () => {
      mounted = false
    }
  }, [])

  return (
    <AuthContext.Provider value={{ user, profile, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}