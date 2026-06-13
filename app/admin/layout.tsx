'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { Car, MapPin, Star, Inbox, LayoutDashboard, LogOut, Menu, X, BarChart3 } from 'lucide-react'
import { siteConfig } from '@/lib/site'

const nav = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Vehicles', href: '/admin/vehicles', icon: Car },
  { label: 'Routes', href: '/admin/routes', icon: MapPin },
  { label: 'Reviews', href: '/admin/reviews', icon: Star },
  { label: 'Hero Stats', href: '/admin/stats', icon: BarChart3 },
  { label: 'Inquiries', href: '/admin/inquiries', icon: Inbox },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    setAuthed(sessionStorage.getItem('lr_admin') === '1')
  }, [])

  const login = () => {
    const adminPw = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123'
    if (pw === adminPw) { sessionStorage.setItem('lr_admin','1'); setAuthed(true) }
    else alert('Wrong password')
  }

  const logout = () => { sessionStorage.removeItem('lr_admin'); setAuthed(false) }

  if (!authed) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm">
        <div className="text-center mb-6">
          <Image
            src={siteConfig.logo}
            alt={siteConfig.name}
            width={160}
            height={56}
            className="h-14 w-auto object-contain mx-auto mb-3"
          />
          <h1 className="font-bold text-xl">Admin</h1>
          <p className="text-gray-500 text-sm mt-1">Enter your admin password</p>
        </div>
        <input type="password" placeholder="Password" value={pw}
          onChange={e => setPw(e.target.value)} onKeyDown={e => e.key==='Enter' && login()}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm mb-4
            focus:outline-none focus:ring-2 focus:ring-green-400" />
        <button onClick={login}
          className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-colors">
          Sign In
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-60 bg-white border-r border-gray-100
        flex flex-col transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Image
              src={siteConfig.logo}
              alt={siteConfig.name}
              width={120}
              height={40}
              className="h-9 w-auto object-contain"
            />
          </div>
          <div className="text-xs text-gray-400 mt-1">Admin Panel</div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {nav.map(({ label, href, icon: Icon }) => (
            <Link key={href} href={href} onClick={() => setSidebarOpen(false)}
              className={`admin-sidebar-link ${pathname === href ? 'active' : 'text-gray-600'}`}>
              <Icon className="w-4 h-4" /> {label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button onClick={logout}
            className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 font-medium px-4 py-2">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
          <Link href="/" className="block mt-1 text-xs text-gray-400 px-4 hover:text-green-600">
            ← View website
          </Link>
        </div>
      </aside>

      {/* Overlay mobile */}
      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 lg:ml-60 flex flex-col min-h-screen">
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-3 lg:hidden">
          <button onClick={() => setSidebarOpen(true)}><Menu className="w-5 h-5 text-gray-600" /></button>
          <span className="font-bold text-green-700">Admin Panel</span>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
