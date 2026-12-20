import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  HeartPulse,
  Music,
  PhoneCall,
  ShieldCheck,
  SmilePlus,
  Sparkles,
  Wind,
} from "lucide-react";
import EmergencyBanner from "../components/EmergencyBanner";
import { useLanguage } from "../context/LanguageContext";

const CARD_META = [
  {
    to: "/exercises",
    icon: Wind,
    gradient: "from-lavender-100/90 via-white to-calmblue-50",
    iconBg: "bg-lavender-100 text-lavender-700",
  },
  {
    to: "/helplines",
    icon: PhoneCall,
    gradient: "from-calmblue-100/80 via-white to-pastelgreen-50",
    iconBg: "bg-calmblue-100 text-calmblue-700",
  },
  {
    to: "/awareness",
    icon: BookOpen,
    gradient: "from-pastelgreen-100/80 via-white to-calmblue-50",
    iconBg: "bg-pastelgreen-100 text-pastelgreen-700",
  },
  {
    to: "/music",
    icon: Music,
    gradient: "from-lavender-100/70 via-white to-pastelgreen-50",
    iconBg: "bg-lavender-100 text-lavender-700",
  },
  {
    to: "/mood-tracker",
    icon: SmilePlus,
    gradient: "from-calmblue-50 via-white to-lavender-100/80",
    iconBg: "bg-calmblue-100 text-calmblue-700",
  },
];

export default function HomePage({ onOpenGrounding }) {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden">
      {/* Subtle calming animated ambient blobs */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-lavender-200/45 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute top-40 right-1/5 h-64 w-64 rounded-full bg-calmblue-200/45 blur-3xl animate-pulse-soft" />
      <div className="pointer-events-none absolute bottom-20 left-10 h-60 w-60 rounded-full bg-pastelgreen-200/40 blur-3xl animate-float-slow" />

      <div className="mindcare-container relative space-y-12 py-10 sm:py-14">
        {/* Hero Section */}
        <section className="glass-card overflow-hidden border-lavender-100 bg-gradient-to-br from-white/95 via-lavender-50/65 to-calmblue-50/75 p-7 sm:p-11">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-lavender-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-lavender-700 shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t.home.pill}</span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                {t.home.titleLine1}{" "}
                <span className="bg-gradient-to-r from-lavender-700 via-calmblue-700 to-pastelgreen-700 bg-clip-text text-transparent">
                  {t.home.titleLine2}
                </span>
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {t.home.intro}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/self-check" className="btn-primary">
                  {t.home.ctaSelfCheck}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/exercises" className="btn-secondary">
                  {t.home.ctaExercises}
                </Link>
                <Link to="/helplines" className="btn-secondary">
                  <PhoneCall className="h-4 w-4 text-calmblue-700" />
                  {t.home.ctaHelplines}
                </Link>
                {onOpenGrounding && (
                  <button
                    type="button"
                    onClick={onOpenGrounding}
                    className="inline-flex items-center gap-2 rounded-xl border border-calmblue-200 bg-calmblue-50 px-4 py-2.5 text-sm font-semibold text-calmblue-700 transition hover:bg-calmblue-100"
                  >
                    <Wind className="h-4 w-4" />
                    {t.grounding.title}
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/80 bg-white/85 p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pastelgreen-100 text-pastelgreen-700">
                    <HeartPulse className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{t.home.checkInTitle}</p>
                    <p className="text-xs text-slate-500">{t.home.checkInSub}</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl bg-lavender-50 p-3">
                    <p className="font-bold text-lavender-700">{t.home.stat1Title}</p>
                    <p className="mt-0.5 text-slate-600">{t.home.stat1Sub}</p>
                  </div>
                  <div className="rounded-xl bg-calmblue-50 p-3">
                    <p className="font-bold text-calmblue-700">{t.home.stat2Title}</p>
                    <p className="mt-0.5 text-slate-600">{t.home.stat2Sub}</p>
                  </div>
                  <div className="rounded-xl bg-pastelgreen-50 p-3">
                    <p className="font-bold text-pastelgreen-700">{t.home.stat3Title}</p>
                    <p className="mt-0.5 text-slate-600">{t.home.stat3Sub}</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="font-bold text-slate-800">{t.home.stat4Title}</p>
                    <p className="mt-0.5 text-slate-600">{t.home.stat4Sub}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-pastelgreen-700" />
                  <span>{t.home.openAccessNote}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Five Interactive Feature Cards */}
        <section aria-labelledby="features-heading" className="space-y-5">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 id="features-heading" className="text-2xl font-bold text-slate-900">
                {t.home.pillarsHeading}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {t.home.pillarsSub}
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CARD_META.map((meta, index) => {
              const Icon = meta.icon;
              const copy = t.home.cards[index];
              return (
                <Link
                  key={meta.to}
                  to={meta.to}
                  className={`group glass-card flex flex-col justify-between bg-gradient-to-br ${meta.gradient} p-6 hover:-translate-y-1 hover:border-lavender-200 hover:shadow-md ${
                    index === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl ${meta.iconBg} transition-transform group-hover:scale-105`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-600 shadow-sm">
                        {copy.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-lavender-700">
                      {copy.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {copy.desc}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-lavender-700">
                    <span>{t.home.openAction}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Always-Visible Emergency Support Strip */}
        <EmergencyBanner />
      </div>
    </div>
  );
}
