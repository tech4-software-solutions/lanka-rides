import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Vehicle {
  id: string
  name: string
  type: string
  seats: number
  price_per_day: number
  image_url: string
  features: string[]
  available: boolean
  created_at: string
}

export interface Route {
  id: string
  from_city: string
  to_city: string
  distance_km: number
  duration_hours: number
  price_from: number
  image_url: string
  highlights: string[]
  created_at: string
}

export interface Review {
  id: string
  author_name: string
  country: string
  country_flag: string
  rating: number
  content: string
  avatar_initials: string
  created_at: string
}

export interface SiteStats {
  id: string
  happy_tourists: string
  vehicles: string
  destinations: string
  average_rating: string
  updated_at?: string
}

export const DEFAULT_SITE_STATS: SiteStats = {
  id: 'main',
  happy_tourists: '2,400+',
  vehicles: '50+',
  destinations: '25+',
  average_rating: '4.9★',
}

export interface Inquiry {
  id: string
  name: string
  email: string
  phone: string
  pickup_city: string
  pickup_date: string
  return_date: string
  vehicle_type: string
  message: string
  status: 'new' | 'contacted' | 'booked' | 'cancelled'
  estimated_amount?: number
  created_at: string
}
