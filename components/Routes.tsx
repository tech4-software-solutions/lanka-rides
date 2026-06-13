'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { MapPin, Clock, ArrowRight } from 'lucide-react'
import { Route } from '@/lib/supabase'
import { useRealtimeTable } from '@/lib/useRealtimeTable'

export default function Routes() {
  const { data, loading } = useRealtimeTable<Route[]>('routes', db =>
    db.from('routes').select('*').order('price_from')
  )
  const routes = data ?? []

  return (
    <section id="destinations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-green-600 text-sm font-bold uppercase tracking-widest">Popular Routes</span>
          <h2 className="font-display text-4xl font-bold mt-2 mb-3">Where Do You Want to Go?</h2>
          <p className="text-gray-500 max-w-md mx-auto">From airport transfers to multi-day island tours — we've got every route covered.</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <div key={i} className="shimmer h-64 rounded-2xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {routes.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-hover bg-white rounded-2xl overflow-hidden border border-gray-100 group cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <Image src={r.image_url} alt={`${r.from_city} to ${r.to_city}`} fill unoptimized
                    className="object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="flex items-center gap-2 text-white font-bold text-lg">
                      <MapPin className="w-4 h-4 text-green-300 shrink-0" />
                      {r.from_city}
                      <ArrowRight className="w-4 h-4 text-white/60" />
                      {r.to_city}
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-5">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {r.distance_km} km</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> ~{r.duration_hours}h</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {r.highlights.slice(0, 3).map((h: string) => (
                      <span key={h} className="bg-green-50 text-green-700 text-xs px-2.5 py-1 rounded-full font-medium">
                        {h}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div>
                      <span className="text-base font-bold text-green-600">From Rs. {r.price_from.toLocaleString()}</span>
                    </div>
                    <a href="#booking"
                      className="text-xs font-bold text-green-600 hover:text-green-700 flex items-center gap-1">
                      Book this route <ArrowRight className="w-3 h-3" />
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
