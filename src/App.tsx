import { useEffect, useState } from 'react'
import { supabase } from './supabaseConfig'
import Auth from './components/Auth'
import Dashboard from './components/Dashboard'
import './App.css'

interface User {
  email?: string
}

function App() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession()
      if (data.session?.user) {
        setUser({ email: data.session.user.email })
      }
      setLoading(false)
    }

    checkAuth()

    // Subscribe to auth changes
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({ email: session.user.email })
      } else {
        setUser(null)
      }
    })

    return () => {
      data.subscription?.unsubscribe()
    }
  }, [])

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Memuat aplikasi...</p>
      </div>
    )
  }

  return user ? (
    <Dashboard
      user={user}
      onLogout={() => setUser(null)}
    />
  ) : (
    <Auth onAuth={() => {}} />
  )
}

export default App
