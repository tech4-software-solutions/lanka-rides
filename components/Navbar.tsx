'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Car, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Vehicles', href: '#vehicles' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 nav-blur
        ${scrolled ? 'bg-white/90 shadow-md py-3' : 'bg-transparent py-5'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className={`p-2 rounded-xl transition-colors ${scrolled ? 'bg-green-500' : 'bg-white/20'}`}>
            <Car className={`w-5 h-5 ${scrolled ? 'text-white' : 'text-white'}`} />
          </div>
          <span className={`font-display font-bold text-xl tracking-tight transition-colors
            ${scrolled ? 'text-green-700' : 'text-white'}`}>
            Lanka Rides
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className={`text-sm font-medium transition-colors hover:text-green-400
                ${scrolled ? 'text-gray-600' : 'text-white/90'}`}>
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+94771234567"
            className={`flex items-center gap-2 text-sm font-medium transition-colors
              ${scrolled ? 'text-gray-600' : 'text-white/90'}`}>
            <Phone className="w-4 h-4" /> +94 77 123 4567
          </a>
          <a href="#booking"
            className="bg-green-500 hover:bg-green-600 text-white text-sm font-semibold
              px-5 py-2.5 rounded-xl transition-all hover:scale-105 active:scale-95">
            Book Now
          </a>
        </div>

        {/* Mobile burger */}
        <button onClick={() => setOpen(!open)} className="md:hidden p-2">
          {open
            ? <X className={scrolled ? 'text-gray-800' : 'text-white'} />
            : <Menu className={scrolled ? 'text-gray-800' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 px-4 py-4"
          >
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                className="block py-3 text-sm text-gray-700 font-medium border-b border-gray-50 last:border-0">
                {l.label}
              </a>
            ))}
            <a href="#booking" onClick={() => setOpen(false)}
              className="mt-3 block text-center bg-green-500 text-white font-semibold py-3 rounded-xl">
              Book Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
