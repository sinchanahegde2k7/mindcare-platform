# MINDCARE — Complete Beginner-Friendly Deployment Guide

Welcome! If you have never deployed a full-stack website before, **follow this guide line by line from top to bottom**. Every single button to click, field to type, and secret to copy is written out for you.

---

## How MINDCARE Works (The Big Picture)

MINDCARE has **3 separate pieces** that live on 3 free cloud platforms and talk to each other:

```text
  [ Your Browser ]
         │
         ▼  opens website UI
  1. VERCEL (Frontend: React + Vite)
         │
         ├──► logs in / signs up directly ──► 2. SUPABASE (Database + Auth)
         │                                            ▲
         └──► sends API requests (/api/...) ──► 3. RENDER (Backend: Python Flask)
```

1. **Supabase** = Your **Database** (stores helplines, articles, music, mood journals) + **Login System** (handles sign-up, login, password reset).
2. **Render** = Your **Backend Brain** (Python Flask API that verifies users, calculates mood charts with Pandas/NumPy, and enforces admin permissions).
3. **Vercel** = Your **Website Frontend** (React app that users actually see and click on).

> **Order matters!** Always set up **GitHub → Supabase → Render → Vercel → Final Link** in that exact order.

---

## Phase 0: Before You Start (Free Accounts Needed)

Create free accounts (you can sign in with GitHub on all of them):
1. **GitHub** — [https://github.com](https://github.com)
2. **Supabase** — [https://supabase.com](https://supabase.com)
3. **Render** — [https://render.com](https://render.com)
4. **Vercel** — [https://vercel.com](https://vercel.com)

Also open a blank **Notepad** window on your computer. Whenever we copy a URL or secret key, paste it into that Notepad temporarily so you don't lose anything. *(Delete that Notepad text once you finish deploying!)*

---

## Phase 1: Upload Your Project to GitHub

Render and Vercel pull your code directly from GitHub.

1. Go to [https://github.com/new](https://github.com/new).
2. Repository name: `mindcare-platform` (Private or Public — both work).
3. **Do NOT** check "Add a README file" or ".gitignore" (we already created them!).
4. Click **Create repository**.
5. Copy the repository URL shown on the page (it looks like `https://github.com/YOUR_USERNAME/mindcare-platform.git`).
6. Open PowerShell inside `c:\Users\SINCHANA\Downloads\Community Project` and run these commands one by one:

```powershell
git init
git add .
git commit -m "Initial MINDCARE full-stack app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mindcare-platform.git
git push -u origin main
```

> **Tip:** Look at `.gitignore` — it already blocks `.env` and `*.db` files so your private secrets never get uploaded to GitHub.

---

## Phase 2: Set Up Supabase (Database + Login)

### 2A. Create Your Supabase Project
1. Log in to [https://supabase.com/dashboard](https://supabase.com/dashboard).
2. Click **New project**.
3. Fill in:
   - **Name:** `mindcare`
   - **Database Password:** Click **Generate a password** (or create a strong one without special characters like `@` or `/` that break URLs, e.g. letters + numbers only). **Save this password in your Notepad!**
   - **Region:** Choose `South Asia (Mumbai)` (`ap-south-1`) or closest to your users.
4. Click **Create new project** and wait ~1–2 minutes until the project finishes setting up.

### 2B. Create All Database Tables (`schema.sql`)
1. In the left sidebar of Supabase, click **SQL Editor** (looks like `>_` / terminal icon).
2. Click **+ New query**.
3. Open `supabase/schema.sql` from your project folder, press `Ctrl + A` then `Ctrl + C` to copy the entire file.
4. Paste it into the Supabase SQL Editor and click **Run** (bottom right, or `Ctrl + Enter`).
5. You should see `Success. No rows returned` at the bottom.

### 2C. Fill Database With Verified Helplines, Articles & Music (`seed.sql`)
1. In the same **SQL Editor**, click **+ New query** again.
2. Open `supabase/seed.sql` from your project folder, copy **everything** (`Ctrl + A`, `Ctrl + C`).
3. Paste into the SQL Editor and click **Run**.
4. Verify it worked:
   - Click **Table Editor** in the left sidebar.
   - Click `helplines` → you should see **14 rows** (Tele-MANAS `14416`, `112`, `102`, KIRAN, Manodarpan, etc.).
   - Click `awareness_articles` → you should see **11 rows**.
   - Click `music_tracks` → you should see **8 rows**.

### 2D. Copy Your 5 Supabase Secrets Into Notepad
You will need 5 values from Supabase. Let's grab each one carefully:

1. Click **Project Settings** (gear icon at bottom-left of sidebar) → click **Data API** (or **API**):
   - Copy **Project URL** (looks like `https://abcdefghijkl.supabase.co`) → label it `SUPABASE_URL` in Notepad.
   - Under **Project API keys**, copy:
     - `anon` `public` key → label it `SUPABASE_ANON_KEY` in Notepad.
     - `service_role` `secret` key (click Reveal) → label it `SUPABASE_SERVICE_ROLE_KEY` in Notepad. *(Never put this in frontend/Vercel!)*
2. Still in **Project Settings**, look for **JWT Settings** (under **API** or **JWT Keys**):
   - Copy **JWT Secret** (a long random string) → label it `SUPABASE_JWT_SECRET` in Notepad.
   - *(Note: If your Supabase project uses the newer "JWT Signing Keys" with ECC/RSA instead of a legacy HS256 secret, our backend `auth.py` automatically verifies via JWKS using `SUPABASE_URL`, and you can still paste your Legacy JWT Secret if shown.)*
3. Now get your **Database Connection String (`DATABASE_URL`)**:
   - At the very top of your Supabase dashboard, click the **Connect** button.
   - Click **Connection String** → **URI**.
   - Look at the **Method** dropdown and select **Transaction pooler** (port **`6543`** — NOT Direct connection on port 5432, because Render uses IPv4 and Supabase Transaction Pooler works cleanly on IPv4!).
   - Copy the URI. It looks like:
     `postgresql://postgres.abcdefghijkl:[YOUR-PASSWORD]@aws-0-ap-south-1.pooler.supabase.com:6543/postgres`
   - Replace `[YOUR-PASSWORD]` (including the square brackets `[` `]`) with the actual Database Password you saved in Step 2A!
   - Label this complete string `DATABASE_URL` in your Notepad.

---

## Phase 3: Deploy Backend to Render (Python Flask API)

1. Log in to [https://dashboard.render.com](https://dashboard.render.com).
2. Click **New +** (top right) → **Web Service**.
3. Connect your GitHub account if asked, then select your **`mindcare-platform`** repository.
4. Fill in the form **exactly** like this:
   - **Name:** `mindcare-api`
   - **Region:** `Singapore` (closest free region to India) or `Oregon`
   - **Branch:** `main`
   - **Root Directory:** `backend`  *(Very important! Don't leave this blank!)*
   - **Runtime:** `Python 3`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn wsgi:app --bind 0.0.0.0:$PORT --workers 2 --threads 4 --timeout 60`
   - **Instance Type:** `Free`
5. Scroll down to **Environment Variables** and click **Add Environment Variable** for each of these 8 keys (copy exact values from your Notepad):

| Key | Value to Paste |
| --- | --- |
| `FLASK_ENV` | `production` |
| `PYTHON_VERSION` | `3.11.5` |
| `DATABASE_URL` | Your Supabase Transaction Pooler URI from Step 2D (port `6543`) |
| `SUPABASE_URL` | `https://YOUR_REF.supabase.co` |
| `SUPABASE_ANON_KEY` | Your Supabase `anon` public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase `service_role` key |
| `SUPABASE_JWT_SECRET` | Your Supabase JWT Secret |
| `CORS_ORIGINS` | `http://localhost:5173` *(We will add your live Vercel URL here in Phase 5!)* |
| `LOCAL_SQLITE_FALLBACK` | `false` |

6. Expand **Advanced** → set **Health Check Path** to `/api/health`.
7. Click **Deploy Web Service**.
8. Wait 2–4 minutes while Render installs Python packages and starts Gunicorn.
9. Once it says **Live** (green badge), look at the top-left for your Render URL (e.g., `https://mindcare-api.onrender.com`). **Copy this URL into your Notepad!**
10. **Test it right now:** Open `https://mindcare-api.onrender.com/api/health` in your browser.
    - You should see:
      ```json
      {"helplines_ready": 14, "service": "mindcare-api", "status": "ok"}
      ```
    - If you see `"helplines_ready": 14`, your backend AND Supabase database are officially talking!

> **Note about Render Free Tier:** Free Render services go to sleep after 15 minutes of no traffic. When someone visits after a break, the very first request takes ~30–50 seconds to wake up. That is normal on Render's free plan.

---

## Phase 4: Deploy Frontend to Vercel (React + Vite)

1. Log in to [https://vercel.com/dashboard](https://vercel.com/dashboard).
2. Click **Add New...** → **Project**.
3. Find your **`mindcare-platform`** GitHub repo and click **Import**.
4. **CRITICAL STEP — Set Root Directory:**
   - Next to **Root Directory**, click **Edit**, select the **`frontend`** folder, and click **Continue**.
5. Verify **Build and Output Settings** (Vercel usually auto-detects Vite):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Open the **Environment Variables** section and add these exact **3 variables**:

| Key | Value to Paste |
| --- | --- |
| `VITE_API_BASE_URL` | `https://YOUR-RENDER-NAME.onrender.com/api` *(Must end with `/api` and NO trailing slash!)* |
| `VITE_SUPABASE_URL` | `https://YOUR_REF.supabase.co` *(From your Notepad)* |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase `anon` public key *(From your Notepad — NEVER use `service_role` here!)* |

7. Click **Deploy** and wait ~1–2 minutes.
8. When the confetti finishes, click **Visit** (or copy the live domain shown, e.g., `https://mindcare-platform.vercel.app`). **Save your Vercel URL in Notepad (without a trailing `/`).**

---

## Phase 5: Connect Everything Together (2 Final Steps — Do Not Skip!)

Right now your Vercel website is live, **but** Render doesn't know Vercel's URL yet (CORS security blocks unknown websites), and Supabase doesn't know where to redirect users after password reset/email signup. Let's connect both in 60 seconds:

### 5A. Allow Vercel to Call Render (`CORS_ORIGINS`)
1. Go back to your Render dashboard → click `mindcare-api` → left menu **Environment**.
2. Find `CORS_ORIGINS` and click **Edit**.
3. Change its value to:
   ```text
   https://YOUR-EXACT-VERCEL-URL.vercel.app,http://localhost:5173
   ```
   *(Make sure there is NO `/` at the end of `.vercel.app` and NO spaces around the comma!)*
4. Click **Save, rebuild, and deploy** (or **Save Changes** → **Manual Deploy** → **Deploy latest commit**).

### 5B. Tell Supabase Your Live Website URL
1. Go to Supabase Dashboard → left sidebar **Authentication** → **URL Configuration**.
2. Set **Site URL** to:
   ```text
   https://YOUR-EXACT-VERCEL-URL.vercel.app
   ```
3. Under **Redirect URLs**, click **Add URL** and add:
   - `https://YOUR-EXACT-VERCEL-URL.vercel.app/**`
   - `http://localhost:5173/**`
4. Click **Save**.

> **Optional (Easier Sign-Up for Demos):** By default, Supabase asks new users to click a confirmation link in their email before logging in. If you want users to register and log in **instantly** without checking email:
> Go to Supabase → **Authentication** → **Providers** → **Email** → turn OFF **Confirm email** → click **Save**.

---

## Phase 6: Create Your Admin Account & Test Everything

1. Open your live Vercel URL (`https://YOUR-EXACT-VERCEL-URL.vercel.app`).
2. Click **Sign In** (top-right) → switch to **Register** tab → sign up with your email & password.
3. If email confirmation is ON, check your inbox and click the confirmation link, then sign in.
4. Now make your account an **Administrator**:
   - Go to Supabase Dashboard → **SQL Editor** → **+ New query**.
   - Paste and run this (replace with the email you just registered):
     ```sql
     UPDATE public.profiles
     SET role = 'admin'
     WHERE email = 'your-email@example.com';
     ```
5. Go back to your live MINDCARE website and **refresh the page** (or log out and log back in).
6. You will now see a green **Admin** badge in the top navigation bar! Click it to open `/admin`.

### Live Verification Checklist
- [ ] **Homepage:** Shows 5 feature cards; clicking each opens its dedicated page.
- [ ] **Exercises (`/exercises`):** Animated circle expands/shrinks on Start; Pause/Reset work; sound toggle plays calm audio.
- [ ] **Helplines (`/helplines`):** Search `"Tele-MANAS"` shows `14416` with verified date `2026-12-08`; category & location filters work.
- [ ] **Awareness (`/awareness`):** All 11 topic cards open full explanations when clicked.
- [ ] **Music (`/music`):** Clicking Play actually plays audio; volume slider, progress bar, next/prev, and sleep timer work.
- [ ] **Mood Tracker (`/mood-tracker`):** Saving a mood entry updates your Weekly & Monthly Recharts graphs.
- [ ] **Admin (`/admin`):** Shows user/helpline/article/music stats and lets you add, edit, verify, or remove items.

---

## Bonus: How to Run Locally on Your Windows PC

If you want to run and edit the app on your own laptop before pushing updates:

### 1. Install Node.js (One-Time Setup)
Node.js is required to run the React frontend locally:
1. Download the **LTS** installer from [https://nodejs.org](https://nodejs.org) and install it (keep default options checked).
2. Close and reopen PowerShell, then verify: `node -v` and `npm -v`.

### 2. Run the Backend Locally
Open a PowerShell terminal in `c:\Users\SINCHANA\Downloads\Community Project\backend`:
```powershell
copy .env.example .env
# Edit backend\.env with Notepad and paste your Supabase credentials from Phase 2D
# (Or set LOCAL_SQLITE_FALLBACK=true in .env to test locally without Supabase Postgres)
python -m pip install -r requirements.txt
python wsgi.py
```
Backend runs at `http://127.0.0.1:5000`.

### 3. Run the Frontend Locally
Open a **second** PowerShell terminal in `c:\Users\SINCHANA\Downloads\Community Project\frontend`:
```powershell
copy .env.example .env
# Edit frontend\.env with Notepad and paste VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY
npm install
npm run dev
```
Open `http://localhost:5173` in your browser!

### 4. Run Automated Backend Tests
From the project root folder:
```powershell
python -m pytest backend/tests/test_api.py -v
```

---

## Troubleshooting Cheat Sheet (If Anything Goes Wrong)

| Problem | Exact Fix |
| --- | --- |
| **CORS error** in browser console (`blocked by CORS policy`) | Check `CORS_ORIGINS` in Render. It must match your Vercel URL **character-for-character** with `https://` and **no trailing `/`**. Redeploy Render after editing. |
| **404 Page Not Found** when refreshing `/exercises` or `/music` on Vercel | Make sure **Root Directory** in Vercel Project Settings is set to `frontend` so Vercel reads `frontend/vercel.json`. |
| **Render fails to connect to Supabase DB** (`Network is unreachable` / IPv6 error) | In Supabase **Connect → Connection String**, switch from *Direct connection* (port `5432`) to **Transaction pooler** (port **`6543`**) and update `DATABASE_URL` in Render. |
| **Frontend calls `https://your-site.vercel.app/api/...` and gets 404** | Your `VITE_API_BASE_URL` in Vercel is missing or wrong. Set it to `https://YOUR-RENDER-NAME.onrender.com/api` and **Redeploy** Vercel (Vite bakes env vars in during build!). |
| **Admin button doesn't appear after SQL `UPDATE`** | Make sure you used the exact same email you signed in with, then log out and log back in (or refresh `/admin`). |
| **`Invalid authentication token` on Flask API** | Check that `SUPABASE_URL` and `SUPABASE_JWT_SECRET` in Render come from the **exact same** Supabase project as `VITE_SUPABASE_URL` in Vercel. |
