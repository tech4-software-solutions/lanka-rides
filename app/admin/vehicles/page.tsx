'use client'
import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, Check, AlertTriangle } from 'lucide-react'
import { supabase, Vehicle } from '@/lib/supabase'
import toast from 'react-hot-toast'
import Image from 'next/image'

const empty = { name:'', type:'Sedan', seats:4, price_per_day:6500, image_url:'', features:[], available:true }

export default function AdminVehicles() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState<Partial<Vehicle>>(empty)
  const [isNew, setIsNew] = useState(true)
  const [deleting, setDeleting] = useState<string|null>(null)
  const [featuresInput, setFeaturesInput] = useState('')

  const load = async () => {
    const { data } = await supabase.from('vehicles').select('*').order('created_at')
    setVehicles(data || [])
  }

  useEffect(() => { load() }, [])

  const openNew = () => {
    setEditing(empty); setFeaturesInput(''); setIsNew(true); setModal(true)
  }
  const openEdit = (v: Vehicle) => {
    setEditing(v); setFeaturesInput(v.features.join(', ')); setIsNew(false); setModal(true)
  }

  const save = async () => {
    const features = featuresInput.split(',').map(s => s.trim()).filter(Boolean)
    const payload = { ...editing, features }
    if (!payload.name || !payload.image_url) { toast.error('Name and image URL are required'); return }

    if (isNew) {
      const { error } = await supabase.from('vehicles').insert([payload])
      if (error) { toast.error(error.message); return }
      toast.success('Vehicle added!')
    } else {
      const { error } = await supabase.from('vehicles').update(payload).eq('id', editing.id)
      if (error) { toast.error(error.message); return }
      toast.success('Vehicle updated!')
    }
    setModal(false); load()
  }

  const del = async (id: string) => {
    const { error } = await supabase.from('vehicles').delete().eq('id', id)
    if (error) { toast.error(error.message); return }
    toast.success('Deleted'); setDeleting(null); load()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vehicles</h1>
          <p className="text-gray-500 text-sm">{vehicles.length} vehicles in fleet</p>
        </div>
        <button onClick={openNew}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white
            font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors">
          <Plus className="w-4 h-4" /> Add Vehicle
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full admin-table">
          <thead className="bg-gray-50">
            <tr>
              <th>Vehicle</th>
              <th>Type</th>
              <th>Seats</th>
              <th>Price/Day</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map(v => (
              <tr key={v.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-10 rounded-lg overflow-hidden shrink-0">
                      <Image src={v.image_url} alt={v.name} fill className="object-cover" />
                    </div>
                    <span className="font-medium text-gray-900">{v.name}</span>
                  </div>
                </td>
                <td>{v.type}</td>
                <td>{v.seats}</td>
                <td className="font-medium">Rs. {v.price_per_day.toLocaleString()}</td>
                <td>
                  <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full
                    ${v.available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {v.available ? <><Check className="w-3 h-3" /> Available</> : 'Unavailable'}
                  </span>
                </td>
                <td>
                  <div className="flex items-center gap-2">
                    <button onClick={() => openEdit(v)}
                      className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-700">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => setDeleting(v.id)}
                      className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-bold text-lg">{isNew ? 'Add Vehicle' : 'Edit Vehicle'}</h2>
              <button onClick={() => setModal(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="p-6 space-y-4">
              <Field label="Vehicle Name *" value={editing.name||''} onChange={v => setEditing(e=>({...e,name:v}))} />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="admin-label">Type</label>
                  <select value={editing.type||'Sedan'} onChange={e => setEditing(ed=>({...ed,type:e.target.value}))}
                    className="admin-input">
                    {['Sedan','SUV','Minivan','Luxury'].map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
                <Field label="Seats" type="number" value={String(editing.seats||4)}
                  onChange={v => setEditing(e=>({...e,seats:Number(v)}))} />
              </div>
              <Field label="Price per Day (Rs.)" type="number" value={String(editing.price_per_day||'')}
                onChange={v => setEditing(e=>({...e,price_per_day:Number(v)}))} />
              <Field label="Image URL (Unsplash)" value={editing.image_url||''}
                onChange={v => setEditing(e=>({...e,image_url:v}))} placeholder="https://images.unsplash.com/..." />
              <div>
                <label className="admin-label">Features (comma separated)</label>
                <input value={featuresInput} onChange={e=>setFeaturesInput(e.target.value)}
                  placeholder="AC, English Driver, USB Charging"
                  className="admin-input" />
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" id="avail" checked={editing.available}
                  onChange={e=>setEditing(ed=>({...ed,available:e.target.checked}))} className="w-4 h-4 accent-green-500" />
                <label htmlFor="avail" className="text-sm text-gray-700">Available for booking</label>
              </div>
              {editing.image_url && (
                <div className="relative h-32 rounded-xl overflow-hidden">
                  <Image src={editing.image_url} alt="preview" fill className="object-cover" />
                </div>
              )}
            </div>
            <div className="flex gap-3 p-6 border-t border-gray-100">
              <button onClick={() => setModal(false)}
                className="flex-1 border border-gray-200 text-gray-600 font-medium py-2.5 rounded-xl text-sm">
                Cancel
              </button>
              <button onClick={save}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-2.5 rounded-xl text-sm">
                {isNew ? 'Add Vehicle' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {deleting && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full text-center">
            <AlertTriangle className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <h3 className="font-bold text-lg mb-2">Delete Vehicle?</h3>
            <p className="text-gray-500 text-sm mb-5">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={()=>setDeleting(null)} className="flex-1 border border-gray-200 py-2.5 rounded-xl text-sm font-medium">Cancel</button>
              <button onClick={()=>del(deleting)} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl text-sm font-bold">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Field({ label, value, onChange, type='text', placeholder='' }:
  { label:string; value:string; onChange:(v:string)=>void; type?:string; placeholder?:string }) {
  return (
    <div>
      <label className="admin-label">{label}</label>
      <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        className="admin-input" />
    </div>
  )
}
