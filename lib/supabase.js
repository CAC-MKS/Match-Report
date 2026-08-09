import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error('NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY are not set — copy .env.local.example to .env.local and fill them in.')
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export { SUPABASE_URL, SUPABASE_ANON_KEY }

export const upsertSupabase = async (table, data, onConflict = 'match_id') => {
  const url = `${SUPABASE_URL}/rest/v1/${table}?on_conflict=${onConflict}`
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates',
    },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`Supabase Upsert Error: ${res.status}`)
  const text = await res.text()
  return text ? JSON.parse(text) : null
}

export const fetchSupabase = async (table, queryParams) => {
  const url = new URL(`${SUPABASE_URL}/rest/v1/${table}`)
  Object.entries(queryParams).forEach(([key, value]) => url.searchParams.append(key, value))
  const res = await fetch(url, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
    }
  })
  if (!res.ok) throw new Error(`Supabase Error: ${res.status}`)
  return res.json()
}
