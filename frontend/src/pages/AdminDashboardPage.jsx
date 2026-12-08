import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Edit3,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";
import { api } from "../lib/api";

const HELPLINE_CATEGORIES = [
  "Mental Health",
  "Emergency",
  "Ambulance",
  "Student Support",
  "Women's Support",
  "Child Support",
  "Suicide Prevention",
];

const MUSIC_CATEGORIES = [
  "Peaceful Instrumental",
  "Relaxing Piano",
  "Nature Sounds",
  "Rain Sounds",
  "Ocean Waves",
  "Meditation Music",
  "Sleep Music",
  "Stress-Relief Music",
];

const EMPTY_HELPLINE = {
  name: "",
  phone_primary: "",
  phone_secondary: "",
  category: "Mental Health",
  location: "All India (National)",
  availability: "24/7",
  languages: "English, Hindi",
  description: "",
  website_url: "",
  official_source_name: "",
  official_source_url: "",
};

export default function AdminDashboardPage() {
  const [tab, setTab] = useState("stats");
  const [stats, setStats] = useState(null);
  const [helplines, setHelplines] = useState([]);
  const [articles, setArticles] = useState([]);
  const [tracks, setTracks] = useState([]);
  const [users, setUsers] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  // Helpline form
  const [editingHelplineId, setEditingHelplineId] = useState(null);
  const [helplineForm, setHelplineForm] = useState(EMPTY_HELPLINE);

  // Article form
  const [articleForm, setArticleForm] = useState({
    title: "",
    category: "Everyday Stress",
    summary: "",
    simple_explanation: "",
    common_signs: "",
    coping_strategies: "",
    when_to_seek_help: "",
  });

  // Music form
  const [musicForm, setMusicForm] = useState({
    title: "",
    artist: "MINDCARE Soundscape Studio",
    category: "Peaceful Instrumental",
    duration_seconds: 24,
    audio_url: "/audio/peaceful-instrumental.wav",
    description: "",
    license_info: "CC0 / Royalty-Free Audio",
  });

  const loadAll = useCallback(async () => {
    try {
      const [sRes, hRes, aRes, mRes, uRes] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/helplines"),
        api.get("/admin/articles"),
        api.get("/admin/music"),
        api.get("/admin/users"),
      ]);
      setStats(sRes);
      setHelplines(hRes.helplines || []);
      setArticles(aRes.articles || []);
      setTracks(mRes.tracks || []);
      setUsers(uRes.users || []);
    } catch (err) {
      setError(err.message || "Failed to load admin data.");
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const notify = (msg) => {
    setError("");
    setFeedback(msg);
    setTimeout(() => setFeedback(""), 3000);
  };

  // Helpline Actions
  const handleSaveHelpline = async (e) => {
    e.preventDefault();
    try {
      if (editingHelplineId) {
        await api.put(`/admin/helplines/${editingHelplineId}`, helplineForm);
        notify("Helpline contact updated.");
      } else {
        await api.post("/admin/helplines", helplineForm);
        notify("New verified helpline added.");
      }
      setEditingHelplineId(null);
      setHelplineForm(EMPTY_HELPLINE);
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleVerifyHelpline = async (id) => {
    try {
      await api.post(`/admin/helplines/${id}/verify`, {});
      notify("Helpline verified with today's date.");
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteHelpline = async (id) => {
    try {
      await api.delete(`/admin/helplines/${id}`);
      notify("Helpline removed.");
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  // Article Actions
  const handleAddArticle = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/articles", {
        ...articleForm,
        common_signs: articleForm.common_signs
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        coping_strategies: articleForm.coping_strategies
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setArticleForm({
        title: "",
        category: "Everyday Stress",
        summary: "",
        simple_explanation: "",
        common_signs: "",
        coping_strategies: "",
        when_to_seek_help: "",
      });
      notify("Awareness article published.");
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteArticle = async (id) => {
    try {
      await api.delete(`/admin/articles/${id}`);
      notify("Awareness article removed.");
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  // Music Actions
  const handleAddMusic = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/music", musicForm);
      setMusicForm({
        title: "",
        artist: "MINDCARE Soundscape Studio",
        category: "Peaceful Instrumental",
        duration_seconds: 24,
        audio_url: "/audio/peaceful-instrumental.wav",
        description: "",
        license_info: "CC0 / Royalty-Free Audio",
      });
      notify("Music resource added.");
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteMusic = async (id) => {
    try {
      await api.delete(`/admin/music/${id}`);
      notify("Music track removed.");
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  // User Actions
  const handleToggleUser = async (u, changes) => {
    try {
      await api.patch(`/admin/users/${u.id}`, changes);
      notify("User permissions updated.");
      await loadAll();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mindcare-container space-y-6 py-8 sm:py-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-pastelgreen-100 px-3 py-1 text-xs font-semibold text-pastelgreen-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            Authorized Administrator Console
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">Admin Dashboard</h1>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-2xl bg-white p-1.5 shadow-sm">
          {[
            ["stats", "Statistics"],
            ["helplines", "Helplines"],
            ["articles", "Articles"],
            ["music", "Music"],
            ["users", "Users"],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                tab === key
                  ? "bg-lavender-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <div className="rounded-xl border border-pastelgreen-200 bg-pastelgreen-50 px-4 py-2.5 text-xs font-semibold text-pastelgreen-700">
          {feedback}
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-700">
          {error}
        </div>
      )}

      {/* STATS TAB */}
      {tab === "stats" && stats && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="glass-card p-5">
              <p className="text-xs text-slate-500">Registered Users</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">{stats.totals.users}</p>
              <p className="text-xs text-pastelgreen-700">{stats.totals.active_users} active</p>
            </div>
            <div className="glass-card p-5">
              <p className="text-xs text-slate-500">Helpline Directory</p>
              <p className="mt-1 text-2xl font-extrabold text-calmblue-700">{stats.totals.helplines}</p>
              <p className="text-xs text-slate-500">{stats.totals.verified_helplines} verified</p>
            </div>
            <div className="glass-card p-5">
              <p className="text-xs text-slate-500">Awareness & Music</p>
              <p className="mt-1 text-2xl font-extrabold text-lavender-700">
                {stats.totals.articles} / {stats.totals.music_tracks}
              </p>
              <p className="text-xs text-slate-500">Articles / Audio Tracks</p>
            </div>
            <div className="glass-card p-5">
              <p className="text-xs text-slate-500">Mood & Exercise Logs</p>
              <p className="mt-1 text-2xl font-extrabold text-pastelgreen-700">
                {stats.totals.mood_entries} / {stats.totals.exercise_sessions}
              </p>
              <p className="text-xs text-slate-500">{stats.totals.total_exercise_minutes} min guided</p>
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="text-base font-bold text-slate-900">Aggregate Mood Distribution (Anonymized)</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {stats.mood_breakdown.length === 0 ? (
                <p className="text-xs text-slate-500">No mood entries recorded yet.</p>
              ) : (
                stats.mood_breakdown.map((item) => (
                  <div key={item.mood} className="rounded-xl bg-lavender-50 px-4 py-2 text-xs">
                    <span className="font-bold text-lavender-700">{item.mood}:</span> {item.count}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* HELPLINES TAB */}
      {tab === "helplines" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleSaveHelpline} className="glass-card space-y-3 p-5 lg:col-span-5">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Plus className="h-4 w-4 text-lavender-600" />
              {editingHelplineId ? "Edit Helpline Contact" : "Add Verified Helpline"}
            </h2>
            <input
              required
              placeholder="Organization / Helpline Name"
              value={helplineForm.name}
              onChange={(e) => setHelplineForm({ ...helplineForm, name: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                required
                placeholder="Primary Phone"
                value={helplineForm.phone_primary}
                onChange={(e) => setHelplineForm({ ...helplineForm, phone_primary: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
              <input
                placeholder="Secondary Phone (optional)"
                value={helplineForm.phone_secondary}
                onChange={(e) => setHelplineForm({ ...helplineForm, phone_secondary: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={helplineForm.category}
                onChange={(e) => setHelplineForm({ ...helplineForm, category: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              >
                {HELPLINE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <input
                required
                placeholder="Location"
                value={helplineForm.location}
                onChange={(e) => setHelplineForm({ ...helplineForm, location: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
              />
            </div>
            <input
              required
              placeholder="Availability (e.g., 24/7)"
              value={helplineForm.availability}
              onChange={(e) => setHelplineForm({ ...helplineForm, availability: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="Official Website URL"
              value={helplineForm.website_url}
              onChange={(e) => setHelplineForm({ ...helplineForm, website_url: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="Official Source Name (e.g. MoHFW)"
              value={helplineForm.official_source_name}
              onChange={(e) =>
                setHelplineForm({ ...helplineForm, official_source_name: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="Official Source URL"
              value={helplineForm.official_source_url}
              onChange={(e) =>
                setHelplineForm({ ...helplineForm, official_source_url: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <textarea
              required
              rows={2}
              placeholder="Service description"
              value={helplineForm.description}
              onChange={(e) => setHelplineForm({ ...helplineForm, description: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <div className="flex gap-2">
              <button type="submit" className="btn-primary flex-1 py-2 text-xs">
                {editingHelplineId ? "Save Changes" : "Add Helpline"}
              </button>
              {editingHelplineId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingHelplineId(null);
                    setHelplineForm(EMPTY_HELPLINE);
                  }}
                  className="btn-secondary py-2 text-xs"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="glass-card space-y-3 p-5 lg:col-span-7">
            <h2 className="text-base font-bold text-slate-900">Manage Helplines ({helplines.length})</h2>
            <div className="max-h-[480px] space-y-2.5 overflow-y-auto pr-1">
              {helplines.map((h) => (
                <div key={h.id} className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-white p-3 text-xs">
                  <div>
                    <p className="font-bold text-slate-900">
                      {h.name} • <span className="text-lavender-700">{h.phone_primary}</span>
                    </p>
                    <p className="text-slate-500">
                      {h.category} • Verified: {h.last_verified_at}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleVerifyHelpline(h.id)}
                      title="Verify today"
                      className="rounded-lg p-1.5 text-pastelgreen-700 hover:bg-pastelgreen-50"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingHelplineId(h.id);
                        setHelplineForm({
                          name: h.name,
                          phone_primary: h.phone_primary,
                          phone_secondary: h.phone_secondary || "",
                          category: h.category,
                          location: h.location,
                          availability: h.availability,
                          languages: h.languages || "",
                          description: h.description,
                          website_url: h.website_url,
                          official_source_name: h.official_source_name,
                          official_source_url: h.official_source_url,
                        });
                      }}
                      title="Edit helpline"
                      className="rounded-lg p-1.5 text-calmblue-700 hover:bg-calmblue-50"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteHelpline(h.id)}
                      title="Remove helpline"
                      className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ARTICLES TAB */}
      {tab === "articles" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleAddArticle} className="glass-card space-y-3 p-5 lg:col-span-5">
            <h2 className="text-base font-bold text-slate-900">Add Awareness Article</h2>
            <input
              required
              placeholder="Article Title"
              value={articleForm.title}
              onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="Category (e.g., Everyday Stress)"
              value={articleForm.category}
              onChange={(e) => setArticleForm({ ...articleForm, category: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="Short Summary"
              value={articleForm.summary}
              onChange={(e) => setArticleForm({ ...articleForm, summary: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <textarea
              required
              rows={2}
              placeholder="Simple Explanation"
              value={articleForm.simple_explanation}
              onChange={(e) =>
                setArticleForm({ ...articleForm, simple_explanation: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <textarea
              rows={2}
              placeholder="Common Signs (one per line)"
              value={articleForm.common_signs}
              onChange={(e) => setArticleForm({ ...articleForm, common_signs: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <textarea
              rows={2}
              placeholder="Healthy Coping Strategies (one per line)"
              value={articleForm.coping_strategies}
              onChange={(e) =>
                setArticleForm({ ...articleForm, coping_strategies: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <textarea
              required
              rows={2}
              placeholder="When to seek professional help"
              value={articleForm.when_to_seek_help}
              onChange={(e) =>
                setArticleForm({ ...articleForm, when_to_seek_help: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <button type="submit" className="btn-primary w-full py-2 text-xs">
              Publish Article
            </button>
          </form>

          <div className="glass-card space-y-3 p-5 lg:col-span-7">
            <h2 className="text-base font-bold text-slate-900">Published Articles ({articles.length})</h2>
            <div className="max-h-[460px] space-y-2 overflow-y-auto">
              {articles.map((a) => (
                <div key={a.id} className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-3 text-xs">
                  <div>
                    <p className="font-bold text-slate-900">{a.title}</p>
                    <p className="text-slate-500">{a.category}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteArticle(a.id)}
                    className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MUSIC TAB */}
      {tab === "music" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleAddMusic} className="glass-card space-y-3 p-5 lg:col-span-5">
            <h2 className="text-base font-bold text-slate-900">Add Relaxation Track</h2>
            <input
              required
              placeholder="Track Title"
              value={musicForm.title}
              onChange={(e) => setMusicForm({ ...musicForm, title: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <select
              value={musicForm.category}
              onChange={(e) => setMusicForm({ ...musicForm, category: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            >
              {MUSIC_CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              required
              placeholder="Audio URL (e.g. /audio/rain-sounds.wav or HTTPS)"
              value={musicForm.audio_url}
              onChange={(e) => setMusicForm({ ...musicForm, audio_url: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              required
              placeholder="License Information"
              value={musicForm.license_info}
              onChange={(e) => setMusicForm({ ...musicForm, license_info: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <textarea
              rows={2}
              placeholder="Short description"
              value={musicForm.description}
              onChange={(e) => setMusicForm({ ...musicForm, description: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <button type="submit" className="btn-primary w-full py-2 text-xs">
              Add Music Resource
            </button>
          </form>

          <div className="glass-card space-y-3 p-5 lg:col-span-7">
            <h2 className="text-base font-bold text-slate-900">Music Library ({tracks.length})</h2>
            <div className="max-h-[420px] space-y-2 overflow-y-auto">
              {tracks.map((t) => (
                <div key={t.id} className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-3 text-xs">
                  <div>
                    <p className="font-bold text-slate-900">{t.title}</p>
                    <p className="text-slate-500">{t.category} • {t.audio_url}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteMusic(t.id)}
                    className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* USERS TAB */}
      {tab === "users" && (
        <div className="glass-card p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Users className="h-4 w-4 text-lavender-600" />
            Manage Users ({users.length})
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Email</th>
                  <th className="py-2 pr-4">Role</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-2.5 pr-4 font-semibold text-slate-900">{u.full_name}</td>
                    <td className="py-2.5 pr-4 text-slate-600">{u.email}</td>
                    <td className="py-2.5 pr-4">
                      <span
                        className={`rounded-full px-2 py-0.5 font-semibold ${
                          u.role === "admin"
                            ? "bg-lavender-100 text-lavender-700"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4">
                      {u.is_active ? (
                        <span className="text-pastelgreen-700 font-semibold">Active</span>
                      ) : (
                        <span className="text-rose-600 font-semibold">Disabled</span>
                      )}
                    </td>
                    <td className="flex gap-2 py-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          handleToggleUser(u, { role: u.role === "admin" ? "user" : "admin" })
                        }
                        className="rounded-lg border border-slate-200 px-2.5 py-1 hover:bg-slate-50"
                      >
                        Toggle Role
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleUser(u, { is_active: !u.is_active })}
                        className="rounded-lg border border-slate-200 px-2.5 py-1 hover:bg-slate-50"
                      >
                        {u.is_active ? "Disable" : "Enable"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
