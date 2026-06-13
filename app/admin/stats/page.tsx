'use client'
import { useEffect, useState } from 'react'
import { Save } from 'lucide-react'
import { supabase, SiteStats, DEFAULT_SITE_STATS } from '@/lib/supabase'
import toast from 'react-hot-toast'

const fields: { key: keyof SiteStats; label: string; hint: string }[] = [
  { key: 'happy_tourists', label: 'Happy Tourists', hint: 'e.g. 2,400+' },
  { key: 'vehicles', label: 'Vehicles', hint: 'e.g. 50+' },
  { key: 'destinations', label: 'Destinations', hint: 'e.g. 25+' },
  { key: 'average_rating', label: 'Average Rating', hint: 'e.g. 4.9★' },
]

export default function AdminStats() {
  const [stats, setStats] = useState<SiteStats>(DEFAULT_SITE_STATS)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    supabase.from('site_stats').select('*').eq('id', 'main').single()
      .then(({ data }) => { if (data) setStats(data) })
  }, [])

  const save = async () => {
    setSaving(true)
    const { error } = await supabase.from('site_stats').upsert({
      id: 'main',
      happy_tourists: stats.happy_tourists,
      vehicles: stats.vehicles,
      destinations: stats.destinations,
      average_rating: stats.average_rating,
      updated_at: new Date().toISOString(),
    })
    setSaving(false)
    if (error) { toast.error(error.message); return }
    toast.success('Hero stats updated!')
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Hero Stats</h1>
        <p className="text-gray-500 text-sm mt-1">
          Edit the four counters shown on the homepage hero section.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6 max-w-xl">
        <div className="space-y-4">
          {fields.map(({ key, label, hint }) => (
            <div key={key}>
              <label className="admin-label">{label}</label>
              <input
                value={stats[key] as string}
                onChange={e => setStats(s => ({ ...s, [key]: e.target.value }))}
                placeholder={hint}
                className="admin-input"
              />
              <p className="text-xs text-gray-400 mt-1">{hint}</p>
            </div>
          ))}
        </div>

        <button
          onClick={save}
          disabled={saving}
          className="mt-6 flex items-center gap-2 bg-green-500 hover:bg-green-600 disabled:opacity-60
            text-white font-semibold px-5 py-2.5 rounded-xl text-sm"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-100 max-w-xl">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Preview</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {fields.map(({ key, label }) => (
            <div key={key} className="bg-green-800 rounded-xl px-3 py-3 text-center">
              <div className="text-lg font-bold text-white">{stats[key]}</div>
              <div className="text-[10px] text-white/70 mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
