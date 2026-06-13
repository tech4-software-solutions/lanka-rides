# Lanka Rides — Tourist Vehicle Hire Website
## Next.js 14 + Supabase — No Backend Needed!

---

## 🚀 Quick Setup (5 Steps)

### Step 1 — Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) → Sign up (free)
2. Click "New Project"
3. Name it `lanka-rides`, set a password, choose a region
4. Wait ~2 minutes for it to start

### Step 2 — Set Up the Database
1. In Supabase → click **SQL Editor** → **New Query**
2. Copy ALL contents from `supabase-schema.sql`
3. Paste and click **Run**
4. This creates all tables AND adds sample data automatically ✅

### Step 3 — Get Your API Keys
1. In Supabase → **Project Settings** → **API**
2. Copy:
   - **Project URL** (looks like `https://xxxx.supabase.co`)
   - **anon public** key (long string)

### Step 4 — Configure Environment
1. Rename `.env.local.example` to `.env.local`
2. Paste your keys:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_ADMIN_PASSWORD=your-secret-password
```

### Step 5 — Run the Project
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 🏠 Pages

| URL | Description |
|-----|-------------|
| `/` | Main tourist website |
| `/admin` | Admin dashboard (password protected) |
| `/admin/vehicles` | Add/edit/delete vehicles |
| `/admin/routes` | Add/edit/delete routes |
| `/admin/reviews` | Add/edit/delete reviews |
| `/admin/inquiries` | View & manage bookings |

**Admin default password:** `admin123` (change in `.env.local`)

---

## 🌐 Deploy to Vercel (Free!)
1. Push this project to GitHub
2. Go to [vercel.com](https://vercel.com) → Import GitHub repo
3. Add your environment variables in Vercel settings
4. Click Deploy — your site is live! ✅

---

## ✏️ Customisation Guide

### Change business name/phone
- Search `Lanka Rides` → replace with your name
- Search `+94 77 123 4567` → replace with your number
- Search `hello@lankarides.lk` → replace with your email

### Change admin password
- In `.env.local`: set `NEXT_PUBLIC_ADMIN_PASSWORD=yournewpassword`

### Change hero background image
- In `components/Hero.tsx` → change the Unsplash URL

### Add vehicles/routes/reviews
- Login to `/admin` and use the dashboard

---

## 📦 Tech Stack
- **Next.js 14** — React framework
- **Supabase** — Database + Auth (replaces backend completely)
- **Framer Motion** — Animations
- **Tailwind CSS** — Styling
- **Lucide React** — Icons
- **React Hot Toast** — Notifications

---

## 💰 This website is worth Rs. 70,000+
- Professional design with animations
- Real-time database (Supabase)
- Full admin panel
- Mobile responsive
- WhatsApp integration
- SEO ready
- Deploy-ready on Vercel (free hosting)
