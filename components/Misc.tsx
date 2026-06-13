'use client'
import { motion } from 'framer-motion'
import { Search, CheckCircle, Navigation, Shield, Clock, Globe, CreditCard, MessageCircle } from 'lucide-react'

export function HowItWorks() {
  const steps = [
    { icon: Search, title: 'Choose a vehicle', desc: 'Browse our fleet and pick the right vehicle for your group and itinerary.' },
    { icon: CheckCircle, title: 'Send an inquiry', desc: 'Fill in your travel dates and details. We confirm your booking within 1 hour.' },
    { icon: Navigation, title: 'Enjoy your journey', desc: 'Your driver picks you up at your hotel or airport. Sit back and explore Sri Lanka!' },
  ]

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-br from-green-700 to-green-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="absolute rounded-full border border-white/20"
            style={{ width: `${200 + i*100}px`, height: `${200 + i*100}px`,
              top: `${-50 + i*20}px`, right: `${-50 + i*30}px` }} />
        ))}
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-green-300 text-sm font-bold uppercase tracking-widest">How It Works</span>
          <h2 className="font-display text-4xl font-bold text-white mt-2">Book in 3 Easy Steps</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative text-center"
            >
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-green-500/40" />
              )}
              <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center mx-auto mb-5 relative z-10">
                <Icon className="w-7 h-7 text-white" />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {i + 1}
                </div>
              </div>
              <h3 className="font-bold text-white text-lg mb-2">{title}</h3>
              <p className="text-green-200 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Features() {
  const features = [
    { icon: Shield, title: 'Fully Insured', desc: 'All vehicles carry full third-party and comprehensive insurance for total peace of mind.' },
    { icon: Clock, title: '24/7 Support', desc: "We're reachable around the clock via WhatsApp, call, or email throughout your journey." },
    { icon: Globe, title: 'Island-wide Coverage', desc: 'From Jaffna to Hambantota, we cover every destination across Sri Lanka.' },
    { icon: CreditCard, title: 'Transparent Pricing', desc: 'No hidden fees. The price you see is the price you pay — simple and honest.' },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-green-600 text-sm font-bold uppercase tracking-widest">Why Choose Us</span>
          <h2 className="font-display text-4xl font-bold mt-2">Trusted by Thousands</h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-green-200
                hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="text-green-400 font-display font-bold text-xl mb-3">Lanka Rides</div>
          <p className="text-sm leading-relaxed mb-4">Sri Lanka's trusted tourist vehicle hire service. Your journey, our passion.</p>
          <div className="space-y-1 text-sm">
            <div>📞 +94 77 123 4567</div>
            <div>✉️ hello@lankarides.lk</div>
            <div>📍 Colombo, Sri Lanka</div>
          </div>
        </div>
        <div>
          <div className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">Services</div>
          {['Sedan Hire','SUV Hire','Minivan Hire','Luxury Cars','Airport Transfers'].map(s => (
            <a key={s} href="#" className="block text-sm py-1 hover:text-green-400 transition-colors">{s}</a>
          ))}
        </div>
        <div>
          <div className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">Destinations</div>
          {['Colombo','Kandy','Galle','Ella','Sigiriya','Mirissa'].map(d => (
            <a key={d} href="#" className="block text-sm py-1 hover:text-green-400 transition-colors">{d}</a>
          ))}
        </div>
        <div>
          <div className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">Company</div>
          {['About Us','Privacy Policy','Terms of Service'].map(l => (
            <a key={l} href="#" className="block text-sm py-1 hover:text-green-400 transition-colors">{l}</a>
          ))}
        </div>
      </div>
      <div className="border-t border-gray-800 px-4 sm:px-6 py-5 max-w-7xl mx-auto flex flex-col sm:flex-row
        items-center justify-between gap-3 text-xs">
        <span>© 2025 Lanka Rides. All rights reserved.</span>
        <span>Built for Sri Lanka's tourism industry 🇱🇰</span>
      </div>
    </footer>
  )
}

export function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/94771234567?text=Hi! I'd like to book a vehicle."
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full
        flex items-center justify-center shadow-lg wa-pulse"
      title="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white fill-white" />
    </motion.a>
  )
}
