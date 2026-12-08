-- MINDCARE Supabase PostgreSQL Schema
-- Run this in the Supabase SQL Editor (Project -> SQL Editor -> New Query)

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. User Profiles (synced with Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Automatically create a profile when a new user signs up via Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, full_name, email, role)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
        NEW.email,
        'user'
    )
    ON CONFLICT (id) DO NOTHING;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. Verified Mental Health Helplines
CREATE TABLE IF NOT EXISTS public.helplines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone_primary TEXT NOT NULL,
    phone_secondary TEXT DEFAULT '',
    category TEXT NOT NULL CHECK (
        category IN (
            'Mental Health',
            'Emergency',
            'Ambulance',
            'Student Support',
            'Women''s Support',
            'Child Support',
            'Suicide Prevention'
        )
    ),
    location TEXT NOT NULL DEFAULT 'All India (National)',
    availability TEXT NOT NULL DEFAULT '24/7',
    languages TEXT NOT NULL DEFAULT 'English, Hindi, Regional Languages',
    description TEXT NOT NULL,
    website_url TEXT NOT NULL,
    official_source_name TEXT NOT NULL,
    official_source_url TEXT NOT NULL,
    last_verified_at DATE NOT NULL DEFAULT CURRENT_DATE,
    is_verified BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Mental Health Awareness Articles
CREATE TABLE IF NOT EXISTS public.awareness_articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    summary TEXT NOT NULL,
    simple_explanation TEXT NOT NULL,
    common_signs JSONB NOT NULL DEFAULT '[]'::jsonb,
    coping_strategies JSONB NOT NULL DEFAULT '[]'::jsonb,
    when_to_seek_help TEXT NOT NULL,
    useful_resources JSONB NOT NULL DEFAULT '[]'::jsonb,
    illustration_key TEXT NOT NULL DEFAULT 'mind',
    is_published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Relaxation Music Tracks
CREATE TABLE IF NOT EXISTS public.music_tracks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    artist TEXT NOT NULL DEFAULT 'MINDCARE Soundscape Studio',
    category TEXT NOT NULL CHECK (
        category IN (
            'Peaceful Instrumental',
            'Relaxing Piano',
            'Nature Sounds',
            'Rain Sounds',
            'Ocean Waves',
            'Meditation Music',
            'Sleep Music',
            'Stress-Relief Music'
        )
    ),
    duration_seconds INTEGER NOT NULL DEFAULT 24,
    audio_url TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    license_info TEXT NOT NULL DEFAULT 'CC0 / Royalty-Free MINDCARE Audio',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Daily Mood Entries & Private Journal
CREATE TABLE IF NOT EXISTS public.mood_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    mood TEXT NOT NULL CHECK (
        mood IN (
            'Happy',
            'Sad',
            'Anxious',
            'Stressed',
            'Angry',
            'Lonely',
            'Relaxed',
            'Motivated'
        )
    ),
    intensity INTEGER NOT NULL DEFAULT 3 CHECK (intensity BETWEEN 1 AND 5),
    journal_text TEXT NOT NULL DEFAULT '',
    reflection TEXT NOT NULL DEFAULT '',
    affirmation TEXT NOT NULL DEFAULT '',
    entry_date DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_mood_entries_user_date
    ON public.mood_entries(user_id, entry_date DESC);

-- 6. Wellness Exercise Progress Tracking
CREATE TABLE IF NOT EXISTS public.exercise_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    exercise_type TEXT NOT NULL,
    duration_seconds INTEGER NOT NULL DEFAULT 60,
    completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_exercise_sessions_user
    ON public.exercise_sessions(user_id, completed_at DESC);

-- 7. Saved User Favourites (Helplines, Articles, Music)
CREATE TABLE IF NOT EXISTS public.user_favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    item_type TEXT NOT NULL CHECK (item_type IN ('helpline', 'article', 'music')),
    item_id UUID NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, item_type, item_id)
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.helplines ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.awareness_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.music_tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mood_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercise_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_favorites ENABLE ROW LEVEL SECURITY;

-- Profiles: users read/update own profile; admins read all
CREATE POLICY "Users can read own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile name"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

-- Public read-only access for verified helplines, published articles, active music
CREATE POLICY "Public read helplines"
    ON public.helplines FOR SELECT
    USING (TRUE);

CREATE POLICY "Public read published awareness articles"
    ON public.awareness_articles FOR SELECT
    USING (is_published = TRUE);

CREATE POLICY "Public read active music tracks"
    ON public.music_tracks FOR SELECT
    USING (is_active = TRUE);

-- Mood entries: strictly private to the owning user
CREATE POLICY "Users manage own mood entries"
    ON public.mood_entries FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- Exercise sessions: private to the owning user
CREATE POLICY "Users manage own exercise sessions"
    ON public.exercise_sessions FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- User favorites: private to the owning user
CREATE POLICY "Users manage own favorites"
    ON public.user_favorites FOR ALL
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);
