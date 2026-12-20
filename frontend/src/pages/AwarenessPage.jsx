import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  BookOpen,
  ExternalLink,
  HeartHandshake,
  Info,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useNavigate } from "react-router-dom";

function TopicIllustration({ kind }) {
  const palette = {
    lotus: ["#EDE9FE", "#8B5CF6", "#A7F3D0"],
    breeze: ["#E0F2FE", "#0EA5E9", "#DDD6FE"],
    sunrise: ["#FEF3C7", "#F59E0B", "#BAE6FD"],
    waves: ["#E0F2FE", "#0284C7", "#C4B5FD"],
    bridge: ["#ECFDF5", "#10B981", "#BFDBFE"],
    compass: ["#EDE9FE", "#6D28D9", "#7DD3FC"],
    heart: ["#FCE7F3", "#EC4899", "#DDD6FE"],
    shield: ["#ECFDF5", "#059669", "#BAE6FD"],
    leaf: ["#D1FAE5", "#10B981", "#E0F2FE"],
    spark: ["#F3E8FF", "#9333EA", "#A7F3D0"],
    care: ["#E0F2FE", "#0369A1", "#D1FAE5"],
  }[kind] || ["#EDE9FE", "#7C3AED", "#BAE6FD"];

  return (
    <svg viewBox="0 0 120 72" className="h-full w-full" aria-hidden="true">
      <rect width="120" height="72" rx="14" fill={palette[0]} />
      <circle cx="88" cy="24" r="18" fill={palette[2]} opacity="0.7" />
      <circle cx="38" cy="42" r="22" fill={palette[1]} opacity="0.2" />
      <path
        d="M22 48 C36 28, 56 26, 70 42 C82 54, 96 42, 102 34"
        fill="none"
        stroke={palette[1]}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="60" cy="26" r="5" fill={palette[1]} />
    </svg>
  );
}

function TopicBannerImage({ slug, title, kind, className = "h-40 w-full" }) {
  const [imgFailed, setImgFailed] = useState(false);
  if (imgFailed || !slug) {
    return (
      <div className={`${className} overflow-hidden rounded-xl`}>
        <TopicIllustration kind={kind} />
      </div>
    );
  }
  return (
    <div className={`${className} overflow-hidden rounded-xl bg-lavender-50`}>
      <img
        src={`/images/awareness/${slug}.jpg`}
        alt={title}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}

export default function AwarenessPage() {
  const { isAuthenticated, isFavorite, toggleFavorite } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .get("/articles")
      .then((res) => setArticles(res.articles || []))
      .catch(() => setArticles([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const set = new Set(["All"]);
    articles.forEach((a) => set.add(a.category));
    return Array.from(set);
  }, [articles]);

  const filtered = useMemo(() => {
    return articles.filter((art) => {
      if (selectedCategory !== "All" && art.category !== selectedCategory) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (!`${art.title} ${art.summary} ${art.category}`.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [articles, selectedCategory, search]);

  const handleSave = async (e, id) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }
    await toggleFavorite("article", id);
  };

  return (
    <div className="mindcare-container space-y-8 py-8 sm:py-10">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-pastelgreen-100 px-3 py-1 text-xs font-semibold text-pastelgreen-700">
          <BookOpen className="h-3.5 w-3.5" />
          <span>{t.awareness.badge}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">
          {t.awareness.title}
        </h1>
        <p className="max-w-2xl text-sm text-slate-600">
          {t.awareness.subtitle}
        </p>
      </div>

      {/* Responsible Medical Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-calmblue-200 bg-calmblue-50/80 p-4 text-xs text-slate-700">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-calmblue-700" />
        <p>
          <strong>{t.awareness.disclaimerTitle}</strong> {t.awareness.disclaimerBody}
        </p>
      </div>

      {/* Filter Bar */}
      <div className="glass-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.awareness.searchPlaceholder}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 focus:border-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-100"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? "bg-lavender-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-lavender-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      {loading ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="glass-card h-56 animate-pulse bg-white/60 p-6" />
          ))}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((art) => {
            const saved = isFavorite("article", art.id);
            const localizedTopic = t.awareness.topics?.[art.slug];
            const displayTitle = localizedTopic?.title || art.title;
            const displaySummary = localizedTopic?.summary || art.summary;
            return (
              <article
                key={art.id}
                onClick={() => setActiveArticle(art)}
                className="glass-card group flex cursor-pointer flex-col justify-between p-4 hover:-translate-y-1 hover:border-lavender-300 hover:shadow-md"
              >
                <div>
                  <div className="relative">
                    <TopicBannerImage
                      slug={art.slug}
                      title={displayTitle}
                      kind={art.illustration_key}
                      className="h-44 w-full"
                    />
                    <button
                      type="button"
                      onClick={(e) => handleSave(e, art.id)}
                      aria-label={saved ? "Remove bookmark" : "Bookmark article"}
                      className={`absolute right-2.5 top-2.5 rounded-xl p-2 shadow-sm backdrop-blur-sm transition ${
                        saved
                          ? "bg-lavender-100/95 text-lavender-700"
                          : "bg-white/85 text-slate-500 hover:bg-white hover:text-slate-800"
                      }`}
                    >
                      <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
                    </button>
                  </div>
                  <span className="mt-3 inline-block rounded-full bg-lavender-50 px-2.5 py-0.5 text-[11px] font-semibold text-lavender-700">
                    {localizedTopic?.category || art.category}
                  </span>
                  <h2 className="mt-2 text-lg font-bold text-slate-900 group-hover:text-lavender-700">
                    {displayTitle}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{displaySummary}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-lavender-700">
                  <span>{t.awareness.readFull}</span>
                  <span>→</span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Article Reader Modal */}
      {activeArticle && (() => {
        const activeLocalized = t.awareness.topics?.[activeArticle.slug];
        const modalTitle = activeLocalized?.title || activeArticle.title;
        const modalCategory = activeLocalized?.category || activeArticle.category;
        const modalExplanation = activeLocalized?.simple_explanation || activeArticle.simple_explanation;
        const modalSigns = activeLocalized?.common_signs || activeArticle.common_signs || [];
        const modalStrategies = activeLocalized?.coping_strategies || activeArticle.coping_strategies || [];
        const modalHelp = activeLocalized?.when_to_seek_help || activeArticle.when_to_seek_help;

        return (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-lavender-100 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-8">
            <div className="relative mb-5">
              <TopicBannerImage
                slug={activeArticle.slug}
                title={modalTitle}
                kind={activeArticle.illustration_key}
                className="h-48 w-full sm:h-56"
              />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="absolute right-3 top-3 rounded-xl bg-white/90 p-2 text-slate-500 shadow-sm hover:bg-white hover:text-slate-800"
                aria-label="Close article"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <span className="rounded-full bg-lavender-100 px-2.5 py-0.5 text-[11px] font-semibold text-lavender-700">
                {modalCategory}
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900">
                {modalTitle}
              </h2>
            </div>

            <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-700">
              <section className="rounded-2xl bg-lavender-50/70 p-4">
                <h3 className="font-bold text-slate-900">{t.awareness.simpleExplanation}</h3>
                <p className="mt-1.5">{modalExplanation}</p>
              </section>

              <section>
                <h3 className="font-bold text-slate-900">{t.awareness.commonSigns}</h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  {modalSigns.map((sign, i) => (
                    <li key={i}>{sign}</li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl bg-pastelgreen-50/70 p-4">
                <h3 className="flex items-center gap-1.5 font-bold text-pastelgreen-700">
                  <Sparkles className="h-4 w-4" />
                  {t.awareness.copingStrategies}
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-slate-700">
                  {modalStrategies.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl border border-calmblue-200 bg-calmblue-50/70 p-4">
                <h3 className="flex items-center gap-1.5 font-bold text-calmblue-700">
                  <HeartHandshake className="h-4 w-4" />
                  {t.awareness.whenToSeekHelp}
                </h3>
                <p className="mt-1.5">{modalHelp}</p>
              </section>

              {activeArticle.useful_resources?.length > 0 && (
                <section>
                  <h3 className="font-bold text-slate-900">{t.awareness.usefulResources}</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {activeArticle.useful_resources.map((res, idx) => (
                      <a
                        key={idx}
                        href={res.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-calmblue-700 hover:bg-calmblue-50"
                      >
                        {res.label}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </section>
              )}
            </div>

            <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="btn-primary text-xs"
              >
                {t.awareness.doneReading}
              </button>
            </div>
          </div>
        </div>
        );
      })()}
    </div>
  );
}
