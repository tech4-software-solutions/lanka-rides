'use client'
import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, Star, AlertTriangle } from 'lucide-react'
import { supabase, Review } from '@/lib/supabase'
import toast from 'react-hot-toast'

const empty = { author_name:'', country:'', country_flag:'🌍', rating:5, content:'', avatar_initials:'' }

export default function AdminReviews() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState<Partial<Review>>(empty)
  const [isNew, setIsNew] = useState(true)
  const [deleting, setDeleting] = useState<string|null>(null)

  const load = async () => {
    const { data } = await supabase.from('reviews').select('*').order('created_at', { ascending: false })
    setReviews(data || [])
  }
  useEffect(() => { load() }, [])

  const openNew = () => { setEditing(empty); setIsNew(true); setModal(true) }
  const openEdit = (r: Review) => { setEditing(r); setIsNew(false); setModal(true) }

  const autoInitials = (name: string) => name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2)

  const save = async () => {
    if (!editing.author_name || !editing.content) { toast.error('Name and review are required'); return }
    const initials = editing.avatar_initials || autoInitials(editing.author_name)
    const payload = { ...editing, avatar_initials: initials }
    if (isNew) {
      const { error } = await supabase.from('reviews').insert([payload])
      if (error) { toast.error(error.message); return }
      toast.success('Review added!')
    } else {
      const { error } = await supabase.from('reviews').update(payload).eq('id', editing.id)
      if (error) { toast.error(error.message); return }
      toast.success('Review updated!')
    }
    setModal(false); load()
  }

  const del = async (id: string) => {
    await supabase.from('reviews').delete().eq('id', id)
    toast.success('Deleted'); setDeleting(null); load()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reviews</h1>
          <p className="text-gray-500 text-sm">{reviews.length} reviews</p>
        </div>
        <button onClick={openNew}
          className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2.5 rounded-xl text-sm">
          <Plus className="w-4 h-4" /> Add Review
        </button>
      </div>

      <div className="grid gap-4">
        {reviews.map(r => (
          <div key={r.id} className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center
                  text-green-700 font-bold text-sm shrink-0">{r.avatar_initials}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-sm text-gray-900">{r.author_name}</span>
                    <span className="text-xs text-gray-400">{r.country_flag} {r.country}</span>
                  </div>
                  <div className="flex gap-0.5 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < r.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">"{r.content}"</p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => openEdit(r)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600"><Pencil className="w-4 h-4" /></button>
                <button onClick={() => setDeleting(r.id)} className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="font-bold text-lg">{isNew ? 'Add Review' : 'Edit Review'}</h2>
              <button onClick={() => setModal(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="admin-label">Author Name *</label>
                  <input value={editing.author_name||''} onChange={e=>setEditing(ed=>({...ed,author_name:e.target.value}))} className="admin-input" /></div>
                <div><label className="admin-label">Country</label>
                  <input value={editing.country||''} onChange={e=>setEditing(ed=>({...ed,country:e.target.value}))} placeholder="United Kingdom" className="admin-input" /></div>
                <div><label className="admin-label">Country Flag (emoji)</label>
                  <input value={editing.country_flag||''} onChange={e=>setEditing(ed=>({...ed,country_flag:e.target.value}))} placeholder="🇬🇧" className="admin-input" /></div>
                <div><label className="admin-label">Rating (1-5)</label>
                  <select value={editing.rating||5} onChange={e=>setEditing(ed=>({...ed,rating:Number(e.target.value)}))} className="admin-input">
                    {[5,4,3,2,1].map(n=><option key={n} value={n}>{n} Stars</option>)}
                  </select>
                </div>
              </div>
              <div><label className="admin-label">Review Content *</label>
                <textarea rows={4} value={editing.content||''} onChange={e=>setEditing(ed=>({...ed,content:e.target.value}))}
                  className="admin-input resize-none" /></div>
            </div>
            <div className="flex gap-3 p-6 border-t">
              <button onClick={() => setModal(false)} className="flex-1 border border-gray-200 text-gray-600 font-medium py-2.5 rounded-xl text-sm">Cancel</button>
              <button onClick={save} className="flex-1 bg-green-500 text-white font-bold py-2.5 rounded-xl text-sm">{isNew ? 'Add Review' : 'Save'}</button>
            </div>
          </div>
        </div>
      )}

      {deleting && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center">
            <AlertTriangle className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <h3 className="font-bold text-lg mb-2">Delete Review?</h3>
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
