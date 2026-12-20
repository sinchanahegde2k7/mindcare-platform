import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Label,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Calendar,
  Lock,
  RefreshCw,
  ShieldCheck,
  SmilePlus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import EmergencyBanner from "../components/EmergencyBanner";

const MOODS = [
  { name: "Happy", emoji: "😊", color: "border-amber-300 bg-amber-50 text-amber-800" },
  { name: "Relaxed", emoji: "😌", color: "border-pastelgreen-200 bg-pastelgreen-50 text-pastelgreen-700" },
  { name: "Motivated", emoji: "🌟", color: "border-calmblue-200 bg-calmblue-50 text-calmblue-700" },
  { name: "Anxious", emoji: "😟", color: "border-lavender-200 bg-lavender-50 text-lavender-700" },
  { name: "Stressed", emoji: "😣", color: "border-orange-200 bg-orange-50 text-orange-800" },
  { name: "Sad", emoji: "😔", color: "border-sky-200 bg-sky-50 text-sky-800" },
  { name: "Lonely", emoji: "🫂", color: "border-indigo-200 bg-indigo-50 text-indigo-800" },
  { name: "Angry", emoji: "😠", color: "border-rose-200 bg-rose-50 text-rose-800" },
];

export default function MoodTrackerPage() {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const { isEvening } = useTheme();
  const axisTickColor = isEvening ? "#94A3B8" : "#64748B";
  const axisLabelColor = isEvening ? "#CBD5E1" : "#475569";
  const gridColor = isEvening ? "#334155" : "#E2E8F0";
  const tooltipStyle = isEvening
    ? { backgroundColor: "#0F172A", borderColor: "#334155", color: "#F1F5F9", borderRadius: "12px" }
    : { borderRadius: "12px" };

  const [selectedMood, setSelectedMood] = useState("Relaxed");
  const [intensity, setIntensity] = useState(3);
  const [journalText, setJournalText] = useState("");
  const [reflection, setReflection] = useState("");
  const [entryDate, setEntryDate] = useState(() => new Date().toISOString().slice(0, 10));

  const [affirmation, setAffirmation] = useState("");
  const [affirmationsList, setAffirmationsList] = useState([]);
  const [entries, setEntries] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [crisisNotice, setCrisisNotice] = useState(null);
  const [chartTab, setChartTab] = useState("weekly");

  const loadMoodData = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const [listRes, analyticsRes] = await Promise.all([
        api.get("/moods"),
        api.get("/moods/analytics"),
      ]);
      setEntries(listRes.entries || []);
      setAnalytics(analyticsRes);
    } catch {
      // Handled silently on initial load
    }
  }, [isAuthenticated]);

  useEffect(() => {
    api
      .get("/affirmations/daily")
      .then((res) => {
        setAffirmation(res.today || "");
        setAffirmationsList(res.affirmations || []);
      })
      .catch(() => {
        setAffirmation("My feelings are valid, and I deserve patience and kindness today.");
      });
  }, []);

  useEffect(() => {
    loadMoodData();
  }, [loadMoodData]);

  const cycleAffirmation = () => {
    if (!affirmationsList.length) return;
    const idx = affirmationsList.indexOf(affirmation);
    setAffirmation(affirmationsList[(idx + 1) % affirmationsList.length]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setStatusMsg("");

    if (!isAuthenticated) {
      setErrorMsg("Please sign in to save private mood & journal entries to your account.");
      return;
    }

    setSaving(true);
    try {
      const res = await api.post("/moods", {
        mood: selectedMood,
        intensity,
        journal_text: journalText,
        reflection,
        affirmation,
        entry_date: entryDate,
      });

      if (res.crisis_support_notice?.triggered) {
        setCrisisNotice(res.crisis_support_notice);
      } else {
        setCrisisNotice(null);
      }

      setJournalText("");
      setReflection("");
      setStatusMsg("Your private mood check-in has been saved securely.");
      await loadMoodData();
    } catch (err) {
      setErrorMsg(err.message || "Could not save mood entry.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/moods/${id}`);
      await loadMoodData();
    } catch (err) {
      setErrorMsg(err.message || "Could not delete entry.");
    }
  };

  return (
    <div className="mindcare-container space-y-8 py-8 sm:py-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-calmblue-100 px-3 py-1 text-xs font-semibold text-calmblue-700">
            <Lock className="h-3.5 w-3.5" />
            <span>{t.mood.badge}</span>
          </div>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
            {t.mood.title}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            {t.mood.subtitle}
          </p>
        </div>

        {/* Daily Positive Affirmation Pill */}
        <div className="glass-card max-w-md border-lavender-200 bg-gradient-to-r from-lavender-50 to-pastelgreen-50 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-lavender-700">
              <Sparkles className="h-3.5 w-3.5" />
              {t.mood.affirmationTitle}
            </span>
            <button
              type="button"
              onClick={cycleAffirmation}
              className="rounded-lg p-1 text-slate-500 hover:bg-white hover:text-lavender-700"
              title="New affirmation"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-1.5 text-sm font-medium italic text-slate-800">“{affirmation}”</p>
        </div>
      </div>

      {crisisNotice && <EmergencyBanner />}

      {!isAuthenticated && (
        <div className="glass-card flex flex-col items-start justify-between gap-4 border-lavender-200 bg-lavender-50/75 p-5 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-sm font-bold text-slate-900">
              Sign in to keep your mood history and journal private
            </p>
            <p className="text-xs text-slate-600">
              Your thoughts and mood charts are protected by Supabase Authentication and Row-Level Security.
            </p>
          </div>
          <Link to="/auth" className="btn-primary shrink-0 text-xs">
            Sign In / Register Free
          </Link>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Check-in Form */}
        <form onSubmit={handleSubmit} className="glass-card space-y-5 p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <SmilePlus className="h-5 w-5 text-lavender-600" />
              {t.mood.howFeeling}
            </h2>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Calendar className="h-3.5 w-3.5" />
              <input
                type="date"
                value={entryDate}
                onChange={(e) => setEntryDate(e.target.value)}
                className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
            {MOODS.map((m) => {
              const active = selectedMood === m.name;
              return (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setSelectedMood(m.name)}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                    active
                      ? `${m.color} ring-2 ring-lavender-400`
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="text-lg">{m.emoji}</span>
                  <span>{t.mood.moodNames[m.name] || m.name}</span>
                </button>
              );
            })}
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <span>{t.mood.intensity}</span>
              <span className="rounded-full bg-lavender-100 px-2.5 py-0.5 text-lavender-700">
                {intensity} / 5
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={intensity}
              onChange={(e) => setIntensity(Number(e.target.value))}
              className="mt-2 h-1.5 w-full cursor-pointer accent-lavender-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              {t.mood.journalLabel}
            </label>
            <textarea
              rows={3}
              value={journalText}
              onChange={(e) => setJournalText(e.target.value)}
              placeholder={t.mood.journalPlaceholder}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 focus:border-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              {t.mood.reflectionLabel}
            </label>
            <input
              type="text"
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder={t.mood.reflectionPlaceholder}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-100"
            />
          </div>

          {errorMsg && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {errorMsg}
            </p>
          )}
          {statusMsg && (
            <p className="rounded-xl bg-pastelgreen-50 px-3 py-2 text-xs font-medium text-pastelgreen-700">
              {statusMsg}
            </p>
          )}

          <button type="submit" disabled={saving} className="btn-primary w-full">
            {saving ? t.mood.savingBtn : t.mood.saveBtn}
          </button>

          <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-pastelgreen-700" />
            <span>{t.mood.nonDiagnosticNote}</span>
          </p>
        </form>

        {/* Charts & Analytics */}
        <div className="space-y-6 lg:col-span-7">
          <div className="glass-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{t.mood.chartsTitle}</h2>
                <p className="text-xs text-slate-500">
                  {t.mood.chartsSub}
                </p>
              </div>
              <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setChartTab("weekly")}
                  className={`rounded-lg px-3 py-1.5 ${
                    chartTab === "weekly" ? "bg-white text-lavender-700 shadow-sm" : "text-slate-600"
                  }`}
                >
                  {t.mood.weekly}
                </button>
                <button
                  type="button"
                  onClick={() => setChartTab("monthly")}
                  className={`rounded-lg px-3 py-1.5 ${
                    chartTab === "monthly" ? "bg-white text-lavender-700 shadow-sm" : "text-slate-600"
                  }`}
                >
                  {t.mood.monthly}
                </button>
                <button
                  type="button"
                  onClick={() => setChartTab("distribution")}
                  className={`rounded-lg px-3 py-1.5 ${
                    chartTab === "distribution"
                      ? "bg-white text-lavender-700 shadow-sm"
                      : "text-slate-600"
                  }`}
                >
                  {t.mood.breakdown}
                </button>
              </div>
            </div>

            {/* Summary KPIs */}
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-lavender-50/80 p-3">
                <p className="text-[11px] text-slate-500">{t.mood.totalEntries}</p>
                <p className="text-lg font-extrabold text-lavender-700">
                  {analytics?.total_entries || 0}
                </p>
              </div>
              <div className="rounded-xl bg-calmblue-50/80 p-3">
                <p className="text-[11px] text-slate-500">{t.mood.topMood}</p>
                <p className="text-lg font-extrabold text-calmblue-700">
                  {analytics?.most_frequent_mood
                    ? t.mood.moodNames[analytics.most_frequent_mood] || analytics.most_frequent_mood
                    : "—"}
                </p>
              </div>
              <div className="rounded-xl bg-pastelgreen-50/80 p-3">
                <p className="text-[11px] text-slate-500">{t.mood.streak}</p>
                <p className="text-lg font-extrabold text-pastelgreen-700">
                  {analytics?.current_streak_days || 0}d
                </p>
              </div>
            </div>

            <div className="mt-5 h-72 w-full">
              {!isAuthenticated || !analytics || analytics.total_entries === 0 ? (
                <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-6 text-center text-xs text-slate-500">
                  {isAuthenticated
                    ? "Save your first mood check-in to generate your weekly and monthly mood charts."
                    : "Sign in and log check-ins to visualize your personal weekly & monthly mood charts."}
                </div>
              ) : chartTab === "weekly" ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={analytics.weekly_chart}
                    margin={{ top: 10, right: 16, left: 10, bottom: 22 }}
                  >
                    <defs>
                      <linearGradient id="moodGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0.05} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis dataKey="label" tick={{ fontSize: 11, fill: axisTickColor }}>
                      <Label
                        value={t.mood.xDateLabel}
                        offset={-14}
                        position="insideBottom"
                        style={{ fontSize: 11, fontWeight: 600, fill: axisLabelColor }}
                      />
                    </XAxis>
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 11, fill: axisTickColor }}>
                      <Label
                        value={t.mood.yScoreLabel}
                        angle={-90}
                        position="insideLeft"
                        style={{ textAnchor: "middle", fontSize: 11, fontWeight: 600, fill: axisLabelColor }}
                      />
                    </YAxis>
                    <Tooltip contentStyle={tooltipStyle} />
                    <Area
                      type="monotone"
                      dataKey="wellbeing_score"
                      name="Well-being Score"
                      stroke="#7C3AED"
                      strokeWidth={2.5}
                      fill="url(#moodGradient)"
                      connectNulls
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : chartTab === "monthly" ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={analytics.monthly_chart}
                    margin={{ top: 10, right: 16, left: 10, bottom: 22 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis dataKey="label" tick={{ fontSize: 10, fill: axisTickColor }} interval={4}>
                      <Label
                        value={t.mood.xDateLabel}
                        offset={-14}
                        position="insideBottom"
                        style={{ fontSize: 11, fontWeight: 600, fill: axisLabelColor }}
                      />
                    </XAxis>
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 11, fill: axisTickColor }}>
                      <Label
                        value={t.mood.yScoreLabel}
                        angle={-90}
                        position="insideLeft"
                        style={{ textAnchor: "middle", fontSize: 11, fontWeight: 600, fill: axisLabelColor }}
                      />
                    </YAxis>
                    <Tooltip contentStyle={tooltipStyle} />
                    <Line
                      type="monotone"
                      dataKey="wellbeing_score"
                      name="Monthly Trend"
                      stroke="#0EA5E9"
                      strokeWidth={2.5}
                      dot={{ r: 3 }}
                      connectNulls
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={analytics.mood_distribution}
                    margin={{ top: 10, right: 16, left: 10, bottom: 22 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis dataKey="mood" tick={{ fontSize: 11, fill: axisTickColor }}>
                      <Label
                        value={t.mood.xMoodLabel}
                        offset={-14}
                        position="insideBottom"
                        style={{ fontSize: 11, fontWeight: 600, fill: axisLabelColor }}
                      />
                    </XAxis>
                    <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: axisTickColor }}>
                      <Label
                        value={t.mood.yCountLabel}
                        angle={-90}
                        position="insideLeft"
                        style={{ textAnchor: "middle", fontSize: 11, fontWeight: 600, fill: axisLabelColor }}
                      />
                    </YAxis>
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="count" name="Entries" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
            <p className="mt-2 text-center text-[11px] font-medium text-slate-500">
              {t.mood.scaleLegend}
            </p>
          </div>

          {/* Mood History List */}
          <div className="glass-card p-6">
            <h3 className="text-base font-bold text-slate-900">{t.mood.historyTitle}</h3>
            {entries.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                No journal entries saved yet.
              </p>
            ) : (
              <div className="mt-4 max-h-80 space-y-3 overflow-y-auto pr-1">
                {entries.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-2xl border border-slate-100 bg-white/80 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-lavender-100 px-2.5 py-0.5 text-xs font-bold text-lavender-700">
                          {entry.mood}
                        </span>
                        <span className="text-xs text-slate-500">
                          Intensity {entry.intensity}/5 • {entry.entry_date}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDelete(entry.id)}
                        aria-label="Delete entry"
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {entry.journal_text && (
                      <p className="mt-2 text-sm text-slate-700">{entry.journal_text}</p>
                    )}
                    {entry.reflection && (
                      <p className="mt-1.5 text-xs text-pastelgreen-700">
                        Reflection: {entry.reflection}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
