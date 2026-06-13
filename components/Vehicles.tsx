'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Users, Check, ChevronRight } from 'lucide-react'
import { Vehicle } from '@/lib/supabase'
import { useRealtimeTable } from '@/lib/useRealtimeTable'

export default function Vehicles() {
  const { data, loading } = useRealtimeTable<Vehicle[]>('vehicles', db =>
    db.from('vehicles').select('*').eq('available', true).order('price_per_day')
  )
  const vehicles = data ?? []

  return (
    <section id="vehicles" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-green-600 text-sm font-bold uppercase tracking-widest">Our Fleet</span>
          <h2 className="font-display text-4xl font-bold mt-2 mb-3">Choose Your Ride</h2>
          <p className="text-gray-500 max-w-md mx-auto">All vehicles are air-conditioned, fully insured, and come with an experienced English-speaking driver.</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-gray-100">
                <div className="shimmer h-52" />
                <div className="p-5 space-y-3">
                  <div className="shimmer h-4 rounded w-3/4" />
                  <div className="shimmer h-3 rounded w-1/2" />
                  <div className="shimmer h-8 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {vehicles.map((v, i) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-hover bg-white rounded-2xl overflow-hidden border border-gray-100 group"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image src={v.image_url} alt={v.name} fill unoptimized className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {v.type}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 text-base mb-1">{v.name}</h3>
                  <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-3">
                    <Users className="w-4 h-4" /> {v.seats} seats · Driver included
                  </div>

                  {/* Features */}
                  <div className="space-y-1 mb-4">
                    {v.features.slice(0, 3).map((f: string) => (
                      <div key={f} className="flex items-center gap-2 text-xs text-gray-600">
                        <Check className="w-3.5 h-3.5 text-green-500 shrink-0" /> {f}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div>
                      <span className="text-xl font-bold text-green-600">Rs. {v.price_per_day.toLocaleString()}</span>
                      <span className="text-xs text-gray-400 ml-1">/ day</span>
                    </div>
                    <a href="#booking"
                      className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white
                        text-xs font-bold px-3 py-2 rounded-xl transition-colors">
                      Book <ChevronRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
