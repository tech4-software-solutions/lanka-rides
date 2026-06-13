'use client'

import { STATUS_CHART_COLORS, type DashboardAnalytics } from '@/lib/inquiryAnalytics'
import { formatLKR } from '@/lib/pricing'
import type { Inquiry } from '@/lib/supabase'
import { DollarSign, TrendingUp, Clock, XCircle, Percent, BarChart3 } from 'lucide-react'

const STATUS_LABELS: Record<Inquiry['status'], string> = {
  new: 'New',
  contacted: 'Contacted',
  booked: 'Booked',
  cancelled: 'Cancelled',
}

export function RevenueSummary({ analytics }: { analytics: DashboardAnalytics }) {
  const cards = [
    {
      label: 'Confirmed Revenue',
      value: formatLKR(analytics.confirmedRevenue),
      sub: `${analytics.statusCounts.booked} booked`,
      icon: DollarSign,
      color: 'bg-green-50 text-green-600',
    },
    {
      label: 'Pipeline Value',
      value: formatLKR(analytics.pipelineRevenue),
      sub: `${analytics.statusCounts.new + analytics.statusCounts.contacted} in progress`,
      icon: Clock,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Lost / Cancelled',
      value: formatLKR(analytics.lostRevenue),
      sub: `${analytics.statusCounts.cancelled} cancelled`,
      icon: XCircle,
      color: 'bg-red-50 text-red-600',
    },
    {
      label: 'Conversion Rate',
      value: `${analytics.conversionRate}%`,
      sub: `Avg booking ${formatLKR(analytics.avgBookingValue)}`,
      icon: Percent,
      color: 'bg-purple-50 text-purple-600',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map(({ label, value, sub, icon: Icon, color }) => (
        <div key={label} className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center mb-3`}>
            <Icon className="w-4 h-4" />
          </div>
          <div className="text-xl font-bold text-gray-900">{value}</div>
          <div className="text-sm text-gray-500 mt-0.5">{label}</div>
          <div className="text-xs text-gray-400 mt-1">{sub}</div>
        </div>
      ))}
    </div>
  )
}

export function StatusChart({ analytics }: { analytics: DashboardAnalytics }) {
  const entries = (Object.keys(STATUS_LABELS) as Inquiry['status'][]).map(status => ({
    status,
    label: STATUS_LABELS[status],
    count: analytics.statusCounts[status],
    color: STATUS_CHART_COLORS[status],
  }))
  const max = Math.max(...entries.map(e => e.count), 1)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <div className="flex items-center gap-2 mb-5">
        <BarChart3 className="w-5 h-5 text-green-600" />
        <h2 className="font-bold text-gray-900">Inquiries by Status</h2>
      </div>
      <div className="space-y-4">
        {entries.map(({ status, label, count, color }) => (
          <div key={status}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-medium text-gray-700">{label}</span>
              <span className="text-gray-500">{count}</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${(count / max) * 100}%`, backgroundColor: color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function MonthlyTrendChart({ analytics }: { analytics: DashboardAnalytics }) {
  const data = analytics.monthlyTrend.length
    ? analytics.monthlyTrend
    : [{ label: 'No data', inquiries: 0, revenue: 0 }]

  const maxInquiries = Math.max(...data.map(d => d.inquiries), 1)
  const maxRevenue = Math.max(...data.map(d => d.revenue), 1)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <div className="flex items-center gap-2 mb-5">
        <TrendingUp className="w-5 h-5 text-green-600" />
        <h2 className="font-bold text-gray-900">Monthly Trend</h2>
      </div>
      <div className="flex items-end justify-between gap-2 h-44">
        {data.map(month => (
          <div key={month.label} className="flex-1 flex flex-col items-center gap-1 min-w-0">
            <div className="w-full flex items-end justify-center gap-1 h-32">
              <div
                className="w-2.5 sm:w-4 bg-blue-400 rounded-t-md transition-all"
                style={{ height: `${(month.inquiries / maxInquiries) * 100}%`, minHeight: month.inquiries ? 4 : 0 }}
                title={`${month.inquiries} inquiries`}
              />
              <div
                className="w-2.5 sm:w-4 bg-green-500 rounded-t-md transition-all"
                style={{ height: `${(month.revenue / maxRevenue) * 100}%`, minHeight: month.revenue ? 4 : 0 }}
                title={formatLKR(month.revenue)}
              />
            </div>
            <span className="text-[10px] sm:text-xs text-gray-500 truncate w-full text-center">{month.label}</span>
          </div>
        ))}
      </div>
      <div className="flex gap-4 mt-4 text-xs text-gray-500">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-blue-400" /> Inquiries</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-green-500" /> Booked revenue</span>
      </div>
    </div>
  )
}

export function StatusDonut({ analytics }: { analytics: DashboardAnalytics }) {
  const total = analytics.totalInquiries || 1
  const entries = (Object.keys(STATUS_LABELS) as Inquiry['status'][]).map(status => ({
    status,
    label: STATUS_LABELS[status],
    count: analytics.statusCounts[status],
    color: STATUS_CHART_COLORS[status],
    pct: Math.round((analytics.statusCounts[status] / total) * 100),
  }))

  let offset = 0
  const segments = entries.map(entry => {
    const dash = (entry.count / total) * 100
    const segment = { ...entry, dash, offset }
    offset += dash
    return segment
  })

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <h2 className="font-bold text-gray-900 mb-5">Status Breakdown</h2>
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="relative w-36 h-36 shrink-0">
          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#f3f4f6" strokeWidth="3.2" />
            {segments.map(s => s.count > 0 && (
              <circle
                key={s.status}
                cx="18" cy="18" r="15.9" fill="none"
                stroke={s.color}
                strokeWidth="3.2"
                strokeDasharray={`${s.dash} ${100 - s.dash}`}
                strokeDashoffset={-s.offset}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-gray-900">{analytics.totalInquiries}</span>
            <span className="text-xs text-gray-400">total</span>
          </div>
        </div>
        <div className="flex-1 space-y-2 w-full">
          {entries.map(({ status, label, count, color, pct }) => (
            <div key={status} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-gray-700">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                {label}
              </span>
              <span className="text-gray-500">{count} <span className="text-gray-400">({pct}%)</span></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
