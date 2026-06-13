'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Calendar, Car, User, Phone, Mail, MessageSquare, Send } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { estimateInquiryAmount } from '@/lib/pricing'
import toast from 'react-hot-toast'

const cities = ['Colombo','Kandy','Galle','Ella','Sigiriya','Negombo','Airport (BIA)','Nuwara Eliya','Mirissa','Trincomalee']
const vehicleTypes = ['Sedan (AC)','SUV / 4x4','Minivan','Luxury Car']

export default function BookingForm() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    pickup_city: '', pickup_date: '', return_date: '',
    vehicle_type: '', message: '',
  })
  const [loading, setLoading] = useState(false)

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.pickup_city || !form.pickup_date || !form.return_date || !form.vehicle_type) {
      toast.error('Please fill in all required fields')
      return
    }
    setLoading(true)
    const { data: vehicles } = await supabase.from('vehicles').select('type, price_per_day')
    const estimated_amount = estimateInquiryAmount(
      { ...form, estimated_amount: 0 },
      vehicles || undefined
    )
    const { error } = await supabase.from('inquiries').insert([{ ...form, status: 'new', estimated_amount }])
    setLoading(false)
    if (error) { toast.error('Something went wrong. Please try again.'); return }
    toast.success('Inquiry sent! We\'ll contact you within 1 hour.')
    setForm({ name:'',email:'',phone:'',pickup_city:'',pickup_date:'',return_date:'',vehicle_type:'',message:'' })
  }

  return (
    <section id="booking" className="py-20 bg-gradient-to-br from-green-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-green-600 text-sm font-bold uppercase tracking-widest">Book Your Ride</span>
          <h2 className="font-display text-4xl font-bold mt-2 mb-3">Plan Your Journey</h2>
          <p className="text-gray-500 max-w-md mx-auto">Fill in the details below and we'll get back to you within 1 hour with a confirmed booking.</p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-white rounded-3xl shadow-xl shadow-green-100 p-8 sm:p-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Name */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                Full Name *
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Your name" value={form.name}
                  onChange={e => set('name', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm
                    focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                Email *
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="email" placeholder="your@email.com" value={form.email}
                  onChange={e => set('email', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm
                    focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition" />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                Phone / WhatsApp
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="tel" placeholder="+94 77 000 0000" value={form.phone}
                  onChange={e => set('phone', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm
                    focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition" />
              </div>
            </div>

            {/* Vehicle type */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                Vehicle Type *
              </label>
              <div className="relative">
                <Car className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select value={form.vehicle_type} onChange={e => set('vehicle_type', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm
                    focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition appearance-none bg-white">
                  <option value="">Select vehicle</option>
                  {vehicleTypes.map(v => <option key={v}>{v}</option>)}
                </select>
              </div>
            </div>

            {/* Pick-up city */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                Pick-up City *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select value={form.pickup_city} onChange={e => set('pickup_city', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm
                    focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition appearance-none bg-white">
                  <option value="">Select city</option>
                  {cities.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            {/* Dates */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                Pick-up Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="date" value={form.pickup_date}
                  onChange={e => set('pickup_date', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm
                    focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition" />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                Return Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="date" value={form.return_date}
                  onChange={e => set('return_date', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm
                    focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition" />
              </div>
            </div>

            {/* Message */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                Special Requests
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                <textarea rows={3} placeholder="Any special requirements, itinerary details..." value={form.message}
                  onChange={e => set('message', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm resize-none
                    focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition" />
              </div>
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600
              disabled:bg-green-300 text-white font-bold py-4 rounded-2xl transition-colors text-base"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <><Send className="w-4 h-4" /> Send Inquiry — We reply within 1 hour</>
            )}
          </motion.button>
        </motion.form>
      </div>
    </section>
  )
}
