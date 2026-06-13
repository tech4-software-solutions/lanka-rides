'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Star, Shield, Clock } from 'lucide-react'
import { DEFAULT_SITE_STATS } from '@/lib/supabase'
import { useRealtimeTable } from '@/lib/useRealtimeTable'
import type { SiteStats } from '@/lib/supabase'

export default function Hero() {
  const [offsetY, setOffsetY] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)
  const { data: statsData } = useRealtimeTable<SiteStats>('site_stats', db =>
    db.from('site_stats').select('*').eq('id', 'main').single()
  )
  const stats = statsData ?? DEFAULT_SITE_STATS

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <div
        className="absolute inset-0 hero-parallax"
        style={{ transform: `translateY(${offsetY * 0.4}px)` }}
      >
        <div
          role="img"
          aria-label="Sri Lanka scenic road"
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1588598198321-9735fd788054?w=1600&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/80 via-green-800/70 to-green-900/90" />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{ left: `${15 + i * 15}%`, top: `${20 + i * 10}%` }}
            animate={{ y: [-10, 10, -10], opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/15 backdrop-blur border border-white/30
              text-white text-sm px-4 py-2 rounded-full mb-6"
          >
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span>Sri Lanka's #1 Tourist Vehicle Hire</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Explore Sri Lanka{' '}
            <span className="gradient-text">Your Way</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-white/80 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl"
          >
            Reliable, affordable vehicle hire for tourists — island-wide coverage, 
            experienced English-speaking drivers, no hidden charges.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            {[
              { icon: Shield, label: 'Fully Insured' },
              { icon: Star, label: `${stats.average_rating} Rated` },
              { icon: Clock, label: '24/7 Support' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 bg-white/10 backdrop-blur
                border border-white/20 text-white text-sm px-3 py-2 rounded-lg">
                <Icon className="w-4 h-4 text-green-300" />
                {label}
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#booking"
              className="bg-green-500 hover:bg-green-400 text-white font-bold text-base
                px-8 py-4 rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-green-900/30">
              Book a Vehicle
            </a>
            <a href="#vehicles"
              className="bg-white/15 hover:bg-white/25 backdrop-blur border border-white/30
                text-white font-semibold text-base px-8 py-4 rounded-2xl transition-all">
              View Fleet →
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {[
            { num: stats.happy_tourists, label: 'Happy Tourists' },
            { num: stats.vehicles, label: 'Vehicles' },
            { num: stats.destinations, label: 'Destinations' },
            { num: stats.average_rating, label: 'Average Rating' },
          ].map(({ num, label }) => (
            <div key={label} className="bg-white/10 backdrop-blur border border-white/20
              rounded-2xl px-5 py-4 text-center">
              <div className="text-2xl font-bold text-white">{num}</div>
              <div className="text-xs text-white/70 mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  )
}
