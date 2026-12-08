# MINDCARE — Mental Health Awareness & Support Platform

> **"Your Mind Matters. Your Feelings Matter."**

MINDCARE is a full-stack mental health awareness and emotional well-being platform featuring guided relaxation exercises, a verified Indian helpline directory, educational mental health guides, soothing royalty-free audio soundscapes, private daily mood & journal tracking with visual analytics, Supabase authentication, and a role-protected Admin Dashboard.

---

## Tech Stack

- **Frontend:** React.js (Vite), JavaScript, Tailwind CSS, Recharts, Lucide Icons, `@supabase/supabase-js`
- **Backend:** Python Flask REST API, Gunicorn, Flask-CORS, PyJWT
- **Data Analytics:** Pandas & NumPy (weekly/monthly mood trend aggregation & admin statistics)
- **Database & Auth:** Supabase PostgreSQL (with Row Level Security) + Supabase Auth (JWT verification)
- **Deployment:** Vercel (Frontend) + Render (Flask Backend) + Supabase (Database & Auth)

---

## Project Architecture

```text
Community Project/
├── frontend/                  # React + Vite + Tailwind + Recharts (Vercel-ready)
│   ├── public/audio/          # 8 royalty-free WAV soundscape loops
│   ├── src/
│   │   ├── components/        # Navbar, Footer, EmergencyBanner, EmergencyModal, MiniAudioBar, ProtectedRoute
│   │   ├── context/           # AuthContext (Supabase Auth), AudioContext (persistent player)
│   │   ├── lib/               # supabase.js, api.js
│   │   ├── pages/             # Home, Exercises, Helplines, Awareness, Music, MoodTracker, Auth, Dashboard, Admin
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vercel.json
│   └── vite.config.js
├── backend/                   # Flask REST API + Pandas/NumPy (Render-ready)
│   ├── app/
│   │   ├── routes/            # public.py, user.py, admin.py
│   │   ├── __init__.py        # Flask app factory & CORS
│   │   ├── analytics.py       # Pandas & NumPy mood & platform statistics
│   │   ├── auth.py            # Supabase JWT (HS256 + JWKS) verification & RBAC
│   │   ├── config.py          # Env configuration
│   │   ├── db.py              # PostgreSQL pool + local SQLite test fallback
│   │   └── seed_data.py       # Verified Indian helplines, 11 awareness articles, 8 music tracks
│   ├── tests/                 # Pytest automated API & analytics test suite
│   ├── .env.example
│   ├── Procfile
│   ├── render.yaml
│   ├── requirements.txt
│   ├── seed_supabase.py
│   └── wsgi.py
├── supabase/
│   ├── schema.sql             # PostgreSQL tables, triggers & RLS policies
│   └── seed.sql               # Verified Indian helplines & music tracks SQL
├── DEPLOYMENT.md              # Step-by-step Supabase + Render + Vercel guide
└── README.md
```

---

## Responsible Care & Safety Principles

- MINDCARE provides **educational content and self-care tools only**.
- It **never diagnoses** mental health conditions or claims music/exercises cure illnesses.
- It **never uses automated AI** for crisis intervention—emergency support prominently links to verified human services (**Tele-MANAS: 14416**, **Emergency Assistance: 112**).
- Personal mood & journal entries are private to the authenticated user and enforced by both Flask JWT verification and Supabase Row-Level Security (RLS).

---

## Local Development Setup

### 1. Database (Supabase)
Run [`supabase/schema.sql`](supabase/schema.sql) followed by [`supabase/seed.sql`](supabase/seed.sql) in your Supabase SQL Editor (or run `python backend/seed_supabase.py` once `DATABASE_URL` is configured).

### 2. Backend (Flask)
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate      # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # Fill in DATABASE_URL, SUPABASE_URL, SUPABASE_JWT_SECRET, etc.
python wsgi.py
```

### 3. Frontend (React + Vite)
```bash
cd frontend
npm install
cp .env.example .env        # Fill in VITE_API_BASE_URL, VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
npm run dev
```
