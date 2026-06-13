'use client'

import { useEffect, useState, useRef, useCallback, useId } from 'react'
import { supabase } from '@/lib/supabase'

export type RealtimeTable =
  | 'vehicles'
  | 'routes'
  | 'reviews'
  | 'site_stats'
  | 'inquiries'

export function useRealtimeTable<T>(
  table: RealtimeTable,
  query: (client: typeof supabase) => PromiseLike<{ data: T | null; error: unknown }>
) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const instanceId = useId()
  const queryRef = useRef(query)
  queryRef.current = query

  const refresh = useCallback(async () => {
    const { data: result } = await queryRef.current(supabase)
    if (result !== null) setData(result)
    setLoading(false)
  }, [])

  useEffect(() => {
    refresh()

    const channel = supabase
      .channel(`realtime-${table}-${instanceId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table }, () => refresh())
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [table, instanceId, refresh])

  return { data, loading, refresh }
}
