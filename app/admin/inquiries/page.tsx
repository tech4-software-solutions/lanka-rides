'use client'
import { useEffect, useState } from 'react'
import { Eye, X, Phone, Mail, MapPin, Calendar, Car } from 'lucide-react'
import { supabase, Inquiry, Vehicle } from '@/lib/supabase'
import { estimateInquiryAmount, formatLKR } from '@/lib/pricing'
import toast from 'react-hot-toast'

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  contacted: 'bg-yellow-100 text-yellow-700',
  booked: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [viewing, setViewing] = useState<Inquiry|null>(null)
  const [filter, setFilter] = useState<string>('all')

  const load = async () => {
    let q = supabase.from('inquiries').select('*').order('created_at', { ascending: false })
    if (filter !== 'all') q = q.eq('status', filter)
    const [{ data }, { data: veh }] = await Promise.all([
      q,
      supabase.from('vehicles').select('*'),
    ])
    setInquiries(data || [])
    setVehicles(veh || [])
  }
  useEffect(() => { load() }, [filter])

  const inquiryValue = (inq: Inquiry) => estimateInquiryAmount(inq, vehicles)

  const updateStatus = async (id: string, status: string) => {
    await supabase.from('inquiries').update({ status }).eq('id', id)
    toast.success(`Marked as ${status}`)
    load()
    if (viewing?.id === id) setViewing(v => v ? { ...v, status: status as Inquiry['status'] } : null)
  }

  const updateAmount = async (id: string, estimated_amount: number) => {
    await supabase.from('inquiries').update({ estimated_amount }).eq('id', id)
    toast.success('Booking value updated')
    load()
    if (viewing?.id === id) setViewing(v => v ? { ...v, estimated_amount } : null)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Inquiries</h1>
          <p className="text-gray-500 text-sm">{inquiries.length} inquiries</p>
        </div>
      </div>

      {/* Status filter */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {['all','new','contacted','booked','cancelled'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-colors
              ${filter === s ? 'bg-green-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-green-300'}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full admin-table">
          <thead className="bg-gray-50">
            <tr>
              <th>Name</th>
              <th>Route</th>
              <th>Dates</th>
              <th>Vehicle</th>
              <th>Value</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {inquiries.length === 0 ? (
              <tr><td colSpan={7} className="text-center py-10 text-gray-400 text-sm">No inquiries found</td></tr>
            ) : inquiries.map(inq => (
              <tr key={inq.id}>
                <td>
                  <div className="font-medium text-gray-900">{inq.name}</div>
                  <div className="text-xs text-gray-400">{inq.email}</div>
                </td>
                <td className="text-sm">{inq.pickup_city}</td>
                <td className="text-xs text-gray-500">
                  {inq.pickup_date} → {inq.return_date}
                </td>
                <td className="text-sm">{inq.vehicle_type}</td>
                <td className="text-sm font-medium text-gray-900">{formatLKR(inquiryValue(inq))}</td>
                <td>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${statusColors[inq.status]}`}>
                    {inq.status}
                  </span>
                </td>
                <td>
                  <button onClick={() => setViewing(inq)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500">
                    <Eye className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* View modal */}
      {viewing && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="font-bold text-lg">Inquiry Details</h2>
              <button onClick={() => setViewing(null)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold">
                  {viewing.name[0].toUpperCase()}
                </div>
                <div>
                  <div className="font-bold">{viewing.name}</div>
                  <div className="text-xs text-gray-400">{new Date(viewing.created_at).toLocaleString()}</div>
                </div>
                <span className={`ml-auto text-xs font-bold px-3 py-1 rounded-full capitalize ${statusColors[viewing.status]}`}>
                  {viewing.status}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600"><Mail className="w-4 h-4 text-gray-400" />{viewing.email}</div>
                {viewing.phone && <div className="flex items-center gap-2 text-gray-600"><Phone className="w-4 h-4 text-gray-400" />{viewing.phone}</div>}
                <div className="flex items-center gap-2 text-gray-600"><MapPin className="w-4 h-4 text-gray-400" />{viewing.pickup_city}</div>
                <div className="flex items-center gap-2 text-gray-600"><Car className="w-4 h-4 text-gray-400" />{viewing.vehicle_type}</div>
                <div className="flex items-center gap-2 text-gray-600"><Calendar className="w-4 h-4 text-gray-400" />{viewing.pickup_date} → {viewing.return_date}</div>
              </div>

              {viewing.message && (
                <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-600">
                  <div className="text-xs font-semibold text-gray-400 mb-1 uppercase">Message</div>
                  {viewing.message}
                </div>
              )}

              <div className="bg-green-50 rounded-xl p-4">
                <div className="text-xs font-semibold text-green-700 uppercase mb-1">Estimated Value</div>
                <div className="text-lg font-bold text-green-800">{formatLKR(inquiryValue(viewing))}</div>
                <label className="admin-label mt-3">Override amount (Rs.)</label>
                <input
                  type="number"
                  min={0}
                  defaultValue={viewing.estimated_amount || inquiryValue(viewing)}
                  onBlur={e => {
                    const val = Number(e.target.value)
                    if (val > 0 && val !== viewing.estimated_amount) updateAmount(viewing.id, val)
                  }}
                  className="admin-input"
                />
              </div>

              <div>
                <div className="text-xs font-semibold text-gray-400 uppercase mb-2">Update Status</div>
                <div className="grid grid-cols-2 gap-2">
                  {['new','contacted','booked','cancelled'].map(s => (
                    <button key={s} onClick={() => updateStatus(viewing.id, s)}
                      className={`py-2 rounded-xl text-xs font-bold capitalize transition-colors
                        ${viewing.status === s ? statusColors[s] : 'border border-gray-200 text-gray-500 hover:border-gray-300'}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <a href={`mailto:${viewing.email}`}
                  className="flex-1 flex items-center justify-center gap-1.5 bg-blue-500 hover:bg-blue-600 text-white text-xs font-bold py-2.5 rounded-xl">
                  <Mail className="w-3.5 h-3.5" /> Email
                </a>
                {viewing.phone && (
                  <a href={`tel:${viewing.phone}`}
                    className="flex-1 flex items-center justify-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-bold py-2.5 rounded-xl">
                    <Phone className="w-3.5 h-3.5" /> Call
                  </a>
                )}
                {viewing.phone && (
                  <a href={`https://wa.me/${viewing.phone.replace(/\D/g,'')}`} target="_blank"
                    className="flex-1 flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20b558] text-white text-xs font-bold py-2.5 rounded-xl">
                    WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
