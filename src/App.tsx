import { useEffect } from 'react'
import { supabase } from './lib/supabase'
import { useAuthStore } from './store/authStore'
import './App.css'

function App() {
  const { user, loading, setSession } = useAuthStore()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session)
      }
    )

    return () => subscription.unsubscribe()
  }, [setSession])

  if (loading) {
    return <div className="app-loading">Loading...</div>
  }

  return (
    <div className="app">
      <h1>SplitScribe</h1>
      {user ? (
        <p>Welcome, {user.email}</p>
      ) : (
        <p>Please sign in to get started.</p>
      )}
    </div>
  )
}

export default App
