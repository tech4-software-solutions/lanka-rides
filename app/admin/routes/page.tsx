'use client'
import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, AlertTriangle, ArrowRight } from 'lucide-react'
import { supabase, Route } from '@/lib/supabase'
import toast from 'react-hot-toast'
import Image from 'next/image'

const empty = { from_city:'', to_city:'', distance_km:0, duration_hours:0, price_from:0, image_url:'', highlights:[] }

export default function AdminRoutes() {
  const [routes, setRoutes] = useState<Route[]>([])
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState<Partial<Route>>(empty)
  const [isNew, setIsNew] = useState(true)
  const [deleting, setDeleting] = useState<string|null>(null)
  const [highlightsInput, setHighlightsInput] = useState('')

  const load = async () => {
    const { data } = await supabase.from('routes').select('*').order('price_from')
    setRoutes(data || [])
  }
  useEffect(() => { load() }, [])

  const openNew = () => { setEditing(empty); setHighlightsInput(''); setIsNew(true); setModal(true) }
  const openEdit = (r: Route) => { setEditing(r); setHighlightsInput(r.highlights.join(', ')); setIsNew(false); setModal(true) }

  const save = async () => {
    const highlights = highlightsInput.split(',').map(s=>s.trim()).filter(Boolean)
    const payload = { ...editing, highlights }
    if (!payload.from_city || !payload.to_city || !payload.image_url) {
      toast.error('From, To and Image URL are required'); return
    }
    if (isNew) {
      const { error } = await supabase.from('routes').insert([payload])
      if (error) { toast.error(error.message); return }
      toast.success('Route added!')
    } else {
      const { error } = await supabase.from('routes').update(payload).eq('id', editing.id)
      if (error) { toast.error(error.message); return }
      toast.success('Route updated!')
    }
    setModal(false); load()
  }

  const del = async (id: string) => {
    const { error } = await supabase.from('routes').delete().eq('id', id)
    if (error) { toast.error(error.message); return }
    toast.success('Deleted'); setDeleting(null); load()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Popular Routes</h1>
          <p className="text-gray-500 text-sm">{routes.length} routes configured</p>
        </div>
        <button onClick={openNew}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2.5 rounded-xl text-sm">
          <Plus className="w-4 h-4" /> Add Route
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full admin-table">
          <thead className="bg-gray-50">
            <tr>
              <th>Route</th>
              <th>Distance</th>
              <th>Duration</th>
              <th>From Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {routes.map(r => (
              <tr key={r.id}>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-10 rounded-lg overflow-hidden shrink-0">
                      <Image src={r.image_url} alt={r.from_city} fill className="object-cover" />
                    </div>
                    <div className="flex items-center gap-1.5 font-medium text-gray-900">
                      {r.from_city} <ArrowRight className="w-3.5 h-3.5 text-gray-400" /> {r.to_city}
                    </div>
                  </div>
                </td>
                <td>{r.distance_km} km</td>
                <td>~{r.duration_hours}h</td>
                <td className="font-medium">Rs. {r.price_from.toLocaleString()}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <button onClick={() => openEdit(r)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => setDeleting(r.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="font-bold text-lg">{isNew ? 'Add Route' : 'Edit Route'}</h2>
              <button onClick={() => setModal(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="admin-label">From City *</label>
                  <input value={editing.from_city||''} onChange={e=>setEditing(ed=>({...ed,from_city:e.target.value}))} className="admin-input" /></div>
                <div><label className="admin-label">To City *</label>
                  <input value={editing.to_city||''} onChange={e=>setEditing(ed=>({...ed,to_city:e.target.value}))} className="admin-input" /></div>
                <div><label className="admin-label">Distance (km)</label>
                  <input type="number" value={editing.distance_km||''} onChange={e=>setEditing(ed=>({...ed,distance_km:Number(e.target.value)}))} className="admin-input" /></div>
                <div><label className="admin-label">Duration (hours)</label>
                  <input type="number" step="0.5" value={editing.duration_hours||''} onChange={e=>setEditing(ed=>({...ed,duration_hours:Number(e.target.value)}))} className="admin-input" /></div>
              </div>
              <div><label className="admin-label">From Price (Rs.)</label>
                <input type="number" value={editing.price_from||''} onChange={e=>setEditing(ed=>({...ed,price_from:Number(e.target.value)}))} className="admin-input" /></div>
              <div><label className="admin-label">Image URL *</label>
                <input value={editing.image_url||''} onChange={e=>setEditing(ed=>({...ed,image_url:e.target.value}))} placeholder="https://images.unsplash.com/..." className="admin-input" /></div>
              <div><label className="admin-label">Highlights (comma separated)</label>
                <input value={highlightsInput} onChange={e=>setHighlightsInput(e.target.value)} placeholder="Temple of Tooth, Peradeniya Gardens" className="admin-input" /></div>
              {editing.image_url && (
                <div className="relative h-28 rounded-xl overflow-hidden">
                  <Image src={editing.image_url} alt="preview" fill className="object-cover" />
                </div>
              )}
            </div>
            <div className="flex gap-3 p-6 border-t">
              <button onClick={() => setModal(false)} className="flex-1 border border-gray-200 text-gray-600 font-medium py-2.5 rounded-xl text-sm">Cancel</button>
              <button onClick={save} className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-2.5 rounded-xl text-sm">{isNew ? 'Add Route' : 'Save Changes'}</button>
            </div>
          </div>
        </div>
      )}

      {deleting && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center">
            <AlertTriangle className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <h3 className="font-bold text-lg mb-2">Delete Route?</h3>
            <div className="flex gap-3 mt-5">
              <button onClick={()=>setDeleting(null)} className="flex-1 border py-2.5 rounded-xl text-sm">Cancel</button>
              <button onClick={()=>del(deleting)} className="flex-1 bg-red-500 text-white py-2.5 rounded-xl text-sm font-bold">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
