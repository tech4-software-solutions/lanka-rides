'use client'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { Review, DEFAULT_SITE_STATS } from '@/lib/supabase'
import type { SiteStats } from '@/lib/supabase'
import { useRealtimeTable } from '@/lib/useRealtimeTable'

export default function Reviews() {
  const { data: reviewsData } = useRealtimeTable<Review[]>('reviews', db =>
    db.from('reviews').select('*').order('created_at', { ascending: false })
  )
  const { data: statsData } = useRealtimeTable<SiteStats>('site_stats', db =>
    db.from('site_stats').select('*').eq('id', 'main').single()
  )
  const reviews = reviewsData ?? []
  const stats = statsData ?? DEFAULT_SITE_STATS

  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-green-600 text-sm font-bold uppercase tracking-widest">Testimonials</span>
          <h2 className="font-display text-4xl font-bold mt-2 mb-3">What Tourists Say</h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            {[...Array(5)].map((_, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * i, type: 'spring' }} viewport={{ once: true }}>
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              </motion.div>
            ))}
            <span className="text-gray-500 text-sm ml-1">
              {stats.average_rating} from {stats.happy_tourists} happy tourists
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:shadow-green-50
                transition-shadow duration-300 relative"
            >
              <Quote className="absolute top-5 right-5 w-8 h-8 text-green-100" />
              <div className="flex gap-0.5 mb-3">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{r.content}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center
                  text-green-700 font-bold text-sm shrink-0">
                  {r.avatar_initials}
                </div>
                <div>
                  <div className="font-semibold text-sm text-gray-900">{r.author_name}</div>
                  <div className="text-xs text-gray-400">{r.country_flag} {r.country}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
