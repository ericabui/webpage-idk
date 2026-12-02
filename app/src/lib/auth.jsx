// Signing in and out, for real, with Supabase.
//
// `useUser` tells the rest of the app who is signed in:
//   undefined  we are still checking
//   null       nobody is signed in
//   { email }  this person is signed in
import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from './supabase.js'

export async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  // If the project asks people to confirm their email, no one is signed in
  // yet. Say so plainly instead of leaving the button spinning.
  if (!data.session) {
    throw new Error('Email not confirmed')
  }
}

export async function signIn(email, password) {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

const UserContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    // Ask Supabase who is signed in right now (it remembers across reloads).
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    // And keep in step when someone signs in or out.
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => data.subscription.unsubscribe()
  }, [])

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}

export function useUser() {
  return useContext(UserContext)
}
