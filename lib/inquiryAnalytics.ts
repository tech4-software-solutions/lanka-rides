import type { Inquiry, Vehicle } from '@/lib/supabase'
import { estimateInquiryAmount } from '@/lib/pricing'

export type InquiryStatus = Inquiry['status']

export interface DashboardAnalytics {
  statusCounts: Record<InquiryStatus, number>
  totalInquiries: number
  confirmedRevenue: number
  pipelineRevenue: number
  lostRevenue: number
  conversionRate: number
  avgBookingValue: number
  monthlyTrend: { label: string; inquiries: number; revenue: number }[]
}

function monthKey(date: string): string {
  const d = new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

function monthLabel(key: string): string {
  const [year, month] = key.split('-')
  return new Date(Number(year), Number(month) - 1, 1).toLocaleString('en-LK', {
    month: 'short',
    year: '2-digit',
  })
}

export function buildDashboardAnalytics(
  inquiries: Inquiry[],
  vehicles: Vehicle[] = []
): DashboardAnalytics {
  const statusCounts: Record<InquiryStatus, number> = {
    new: 0,
    contacted: 0,
    booked: 0,
    cancelled: 0,
  }

  let confirmedRevenue = 0
  let pipelineRevenue = 0
  let lostRevenue = 0
  const monthlyMap = new Map<string, { inquiries: number; revenue: number }>()

  for (const inquiry of inquiries) {
    statusCounts[inquiry.status] += 1
    const amount = estimateInquiryAmount(inquiry, vehicles)
    const key = monthKey(inquiry.created_at)
    const month = monthlyMap.get(key) ?? { inquiries: 0, revenue: 0 }
    month.inquiries += 1
    if (inquiry.status === 'booked') month.revenue += amount
    monthlyMap.set(key, month)

    if (inquiry.status === 'booked') confirmedRevenue += amount
    else if (inquiry.status === 'cancelled') lostRevenue += amount
    else pipelineRevenue += amount
  }

  const bookedCount = statusCounts.booked
  const totalInquiries = inquiries.length
  const conversionRate = totalInquiries ? Math.round((bookedCount / totalInquiries) * 100) : 0
  const avgBookingValue = bookedCount ? Math.round(confirmedRevenue / bookedCount) : 0

  const monthlyTrend = Array.from(monthlyMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([key, value]) => ({
      label: monthLabel(key),
      inquiries: value.inquiries,
      revenue: value.revenue,
    }))

  return {
    statusCounts,
    totalInquiries,
    confirmedRevenue,
    pipelineRevenue,
    lostRevenue,
    conversionRate,
    avgBookingValue,
    monthlyTrend,
  }
}

export const STATUS_CHART_COLORS: Record<InquiryStatus, string> = {
  new: '#3b82f6',
  contacted: '#eab308',
  booked: '#22c55e',
  cancelled: '#ef4444',
}
