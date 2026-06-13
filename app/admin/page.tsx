'use client'
import { useEffect, useState, useMemo } from 'react'
import { Car, MapPin, Star, Inbox, TrendingUp } from 'lucide-react'
import { supabase, Inquiry, Vehicle } from '@/lib/supabase'
import { buildDashboardAnalytics } from '@/lib/inquiryAnalytics'
import {
  RevenueSummary,
  StatusChart,
  MonthlyTrendChart,
  StatusDonut,
} from '@/components/admin/DashboardCharts'

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ vehicles: 0, routes: 0, reviews: 0, inquiries: 0, newInquiries: 0 })
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [vehicles, setVehicles] = useState<Vehicle[]>([])

  const loadDashboard = () => {
    Promise.all([
      supabase.from('vehicles').select('*', { count: 'exact', head: true }),
      supabase.from('routes').select('*', { count: 'exact', head: true }),
      supabase.from('reviews').select('*', { count: 'exact', head: true }),
      supabase.from('inquiries').select('*', { count: 'exact', head: true }),
      supabase.from('inquiries').select('*', { count: 'exact', head: true }).eq('status', 'new'),
      supabase.from('inquiries').select('*').order('created_at', { ascending: false }),
      supabase.from('vehicles').select('*'),
    ]).then(([v, r, rv, i, ni, inqRes, vehRes]) => {
      setCounts({
        vehicles: v.count || 0,
        routes: r.count || 0,
        reviews: rv.count || 0,
        inquiries: i.count || 0,
        newInquiries: ni.count || 0,
      })
      setInquiries((inqRes.data as Inquiry[]) || [])
      setVehicles((vehRes.data as Vehicle[]) || [])
    })
  }

  useEffect(() => {
    loadDashboard()
    const tables = ['vehicles', 'routes', 'reviews', 'inquiries'] as const
    const channels = tables.map(table =>
      supabase.channel(`admin-dash-${table}`).on(
        'postgres_changes', { event: '*', schema: 'public', table }, loadDashboard
      ).subscribe()
    )
    return () => { channels.forEach(ch => supabase.removeChannel(ch)) }
  }, [])

  const analytics = useMemo(
    () => buildDashboardAnalytics(inquiries, vehicles),
    [inquiries, vehicles]
  )

  const stats = [
    { label: 'Vehicles', value: counts.vehicles, icon: Car, color: 'bg-blue-50 text-blue-600' },
    { label: 'Routes', value: counts.routes, icon: MapPin, color: 'bg-green-50 text-green-600' },
    { label: 'Reviews', value: counts.reviews, icon: Star, color: 'bg-yellow-50 text-yellow-600' },
    { label: 'Total Inquiries', value: counts.inquiries, icon: Inbox, color: 'bg-purple-50 text-purple-600' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Revenue, inquiries, and business overview.</p>
      </div>

      {counts.newInquiries > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-3">
          <TrendingUp className="w-5 h-5 text-green-600 shrink-0" />
          <p className="text-sm text-green-800 font-medium">
            You have <strong>{counts.newInquiries}</strong> new {counts.newInquiries === 1 ? 'inquiry' : 'inquiries'} waiting for a response!
          </p>
          <a href="/admin/inquiries" className="ml-auto text-xs font-bold text-green-700 hover:underline">View →</a>
        </div>
      )}

      <RevenueSummary analytics={analytics} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-3`}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{value}</div>
            <div className="text-sm text-gray-500 mt-1">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StatusDonut analytics={analytics} />
        <StatusChart analytics={analytics} />
      </div>

      <MonthlyTrendChart analytics={analytics} />
    </div>
  )
}
