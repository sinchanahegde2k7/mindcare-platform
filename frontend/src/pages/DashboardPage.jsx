import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bookmark,
  BookOpen,
  Heart,
  Music2,
  PhoneCall,
  Play,
  SmilePlus,
  UserCheck,
  Wind,
} from "lucide-react";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useAudio } from "../context/AudioContext";

export default function DashboardPage() {
  const { user, refreshProfile } = useAuth();
  const { playTrack } = useAudio();

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [nameInput, setNameInput] = useState("");
  const [saveMsg, setSaveMsg] = useState("");

  useEffect(() => {
    api
      .get("/auth/dashboard")
      .then((res) => {
        setDashboard(res);
        setNameInput(res.user?.full_name || "");
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleUpdateName = async (e) => {
    e.preventDefault();
    setSaveMsg("");
    try {
      await api.put("/auth/me", { full_name: nameInput });
      await refreshProfile();
      setSaveMsg("Profile updated.");
    } catch (err) {
      setSaveMsg(err.message || "Update failed.");
    }
  };

  if (loading) {
    return (
      <div className="mindcare-container py-12">
        <div className="glass-card h-64 animate-pulse p-8" />
      </div>
    );
  }

  const stats = dashboard?.mood_analytics;
  const exSummary = dashboard?.exercise_summary;
  const favs = dashboard?.favorites || { helplines: [], articles: [], music: [] };

  return (
    <div className="mindcare-container space-y-8 py-8 sm:py-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender-100 px-3 py-1 text-xs font-semibold text-lavender-700">
            <UserCheck className="h-3.5 w-3.5" />
            Personal Wellness Space
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
            Hello, {user?.full_name || "Friend"}
          </h1>
          <p className="text-sm text-slate-600">{user?.email}</p>
        </div>

        <form onSubmit={handleUpdateName} className="flex items-center gap-2">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Display name"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-lavender-400 focus:outline-none"
          />
          <button type="submit" className="btn-secondary py-2 text-xs">
            Update Name
          </button>
          {saveMsg && <span className="text-xs font-medium text-pastelgreen-700">{saveMsg}</span>}
        </form>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-card p-5">
          <p className="text-xs text-slate-500">Mood Check-ins</p>
          <p className="mt-1 text-2xl font-extrabold text-lavender-700">
            {stats?.total_entries || 0}
          </p>
          <Link to="/mood-tracker" className="mt-2 inline-block text-xs font-semibold text-lavender-700 hover:underline">
            Open Mood Tracker →
          </Link>
        </div>
        <div className="glass-card p-5">
          <p className="text-xs text-slate-500">Most Frequent Mood</p>
          <p className="mt-1 text-2xl font-extrabold text-calmblue-700">
            {stats?.most_frequent_mood || "—"}
          </p>
          <p className="mt-2 text-xs text-slate-500">Streak: {stats?.current_streak_days || 0} days</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-xs text-slate-500">Wellness Exercises</p>
          <p className="mt-1 text-2xl font-extrabold text-pastelgreen-700">
            {exSummary?.total_sessions || 0} sessions
          </p>
          <p className="mt-2 text-xs text-slate-500">{exSummary?.total_minutes || 0} mindful minutes</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-xs text-slate-500">Saved Favourites</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">
            {favs.helplines.length + favs.articles.length + favs.music.length}
          </p>
          <p className="mt-2 text-xs text-slate-500">Helplines, guides & music</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Saved Helplines */}
        <section className="glass-card p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <PhoneCall className="h-4 w-4 text-calmblue-600" />
            Saved Helplines
          </h2>
          {favs.helplines.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500">
              Bookmark helplines from the{" "}
              <Link to="/helplines" className="font-semibold text-lavender-700 hover:underline">
                Helpline Directory
              </Link>{" "}
              for quick access here.
            </p>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {favs.helplines.map((h) => (
                <li
                  key={h.id}
                  className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">{h.name}</p>
                    <p className="text-slate-500">{h.availability}</p>
                  </div>
                  <a
                    href={`tel:${h.phone_primary.replace(/[^+\d]/g, "")}`}
                    className="btn-primary py-1.5 text-xs"
                  >
                    Call {h.phone_primary}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Favourite Music */}
        <section className="glass-card p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Heart className="h-4 w-4 text-rose-500" />
            Favourite Relaxation Music
          </h2>
          {favs.music.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500">
              Heart tracks on the{" "}
              <Link to="/music" className="font-semibold text-lavender-700 hover:underline">
                Music Page
              </Link>{" "}
              to keep your calming playlist here.
            </p>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {favs.music.map((m) => (
                <li
                  key={m.id}
                  className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <Music2 className="h-4 w-4 text-lavender-600" />
                    <div>
                      <p className="font-bold text-slate-900">{m.title}</p>
                      <p className="text-slate-500">{m.category}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => playTrack(m, favs.music)}
                    className="btn-secondary py-1.5 text-xs"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Play
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Saved Articles */}
        <section className="glass-card p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Bookmark className="h-4 w-4 text-pastelgreen-700" />
            Saved Awareness Guides
          </h2>
          {favs.articles.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500">
              Bookmark guides in{" "}
              <Link to="/awareness" className="font-semibold text-lavender-700 hover:underline">
                Mental Health Awareness
              </Link>
              .
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {favs.articles.map((a) => (
                <li key={a.id} className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-xs">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-pastelgreen-700" />
                    <span className="font-bold text-slate-900">{a.title}</span>
                  </div>
                  <Link to="/awareness" className="font-semibold text-lavender-700 hover:underline">
                    Read
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent Mood & Exercise Activity */}
        <section className="glass-card p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <SmilePlus className="h-4 w-4 text-lavender-600" />
            Recent Moods & Exercises
          </h2>
          <div className="mt-3 space-y-2">
            {(dashboard?.recent_moods || []).slice(0, 3).map((m) => (
              <div key={m.id} className="flex items-center justify-between rounded-xl bg-lavender-50/70 px-3 py-2 text-xs">
                <span className="font-semibold text-slate-800">{m.mood} (Intensity {m.intensity}/5)</span>
                <span className="text-slate-500">{m.entry_date}</span>
              </div>
            ))}
            {(exSummary?.recent_sessions || []).slice(0, 2).map((s) => (
              <div key={s.id} className="flex items-center justify-between rounded-xl bg-pastelgreen-50/70 px-3 py-2 text-xs">
                <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                  <Wind className="h-3.5 w-3.5 text-pastelgreen-700" />
                  {s.exercise_type}
                </span>
                <span className="text-slate-500">{Math.round(s.duration_seconds / 60)} min</span>
              </div>
            ))}
            {!(dashboard?.recent_moods?.length || exSummary?.recent_sessions?.length) && (
              <p className="text-xs text-slate-500">Your recent check-ins and exercises will appear here.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
