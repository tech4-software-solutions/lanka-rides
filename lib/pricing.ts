import type { Inquiry } from '@/lib/supabase'

type VehicleRate = { type: string; price_per_day: number }

const FORM_TO_VEHICLE_TYPE: Record<string, string> = {
  'Sedan (AC)': 'Sedan',
  'SUV / 4x4': 'SUV',
  'Minivan': 'Minivan',
  'Luxury Car': 'Luxury',
}

const DEFAULT_DAILY_RATES: Record<string, number> = {
  'Sedan (AC)': 6500,
  'SUV / 4x4': 12000,
  'Minivan': 16000,
  'Luxury Car': 22000,
}

export function tripDays(pickupDate: string, returnDate: string): number {
  const start = new Date(`${pickupDate}T00:00:00`)
  const end = new Date(`${returnDate}T00:00:00`)
  const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
  return Math.max(1, diff)
}

export function dailyRateForVehicleType(vehicleType: string, vehicles?: VehicleRate[]): number {
  const mappedType = FORM_TO_VEHICLE_TYPE[vehicleType]
  if (mappedType && vehicles?.length) {
    const match = vehicles.find(v => v.type === mappedType)
    if (match) return match.price_per_day
  }
  return DEFAULT_DAILY_RATES[vehicleType] ?? 6500
}

export function estimateInquiryAmount(
  inquiry: Pick<Inquiry, 'vehicle_type' | 'pickup_date' | 'return_date'> & { estimated_amount?: number },
  vehicles?: VehicleRate[]
): number {
  if (inquiry.estimated_amount && inquiry.estimated_amount > 0) {
    return inquiry.estimated_amount
  }
  const days = tripDays(inquiry.pickup_date, inquiry.return_date)
  const daily = dailyRateForVehicleType(inquiry.vehicle_type, vehicles)
  return daily * days
}

export function formatLKR(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-LK')}`
}
