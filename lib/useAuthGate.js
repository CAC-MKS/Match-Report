'use client'
import { useState, useEffect } from 'react'
import { supabase } from './supabase.js'

// Non-redirecting auth check — for gating individual sections of an
// otherwise-public page (unlike app/admin's page-level redirect pattern).
export function useAuthGate() {
  const [authed, setAuthed] = useState(false)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setAuthed(!!user)
      setChecked(true)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthed(!!session)
    })
    return () => subscription.unsubscribe()
  }, [])

  return { authed, checked }
}
