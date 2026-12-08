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

const FEATURE_CARDS = [
  {
    title: "Mental Wellness Exercises",
    description:
      "Interactive breathing circles, 4-7-8 technique, guided meditation, muscle relaxation, and 5-minute calming resets.",
    to: "/exercises",
    icon: Wind,
    badge: "Guided & Interactive",
    gradient: "from-lavender-100/90 via-white to-calmblue-50",
    iconBg: "bg-lavender-100 text-lavender-700",
  },
  {
    title: "Mental Health Helpline Directory",
    description:
      "Searchable directory of verified Indian support numbers including Tele-MANAS (14416), Emergency (112), Student, Women & Child lines.",
    to: "/helplines",
    icon: PhoneCall,
    badge: "Verified Sources",
    gradient: "from-calmblue-100/80 via-white to-pastelgreen-50",
    iconBg: "bg-calmblue-100 text-calmblue-700",
  },
  {
    title: "Mental Health Awareness",
    description:
      "Clear, compassionate guides on stress, anxiety, depression, overthinking, academic pressure, bullying, and seeking help.",
    to: "/awareness",
    icon: BookOpen,
    badge: "11 Core Topics",
    gradient: "from-pastelgreen-100/80 via-white to-calmblue-50",
    iconBg: "bg-pastelgreen-100 text-pastelgreen-700",
  },
  {
    title: "Music for Mental Wellness",
    description:
      "Curated soothing piano, rain, ocean waves, nature, meditation, and sleep soundscapes with sleep timer and favourites.",
    to: "/music",
    icon: Music,
    badge: "8 Soundscapes",
    gradient: "from-lavender-100/70 via-white to-pastelgreen-50",
    iconBg: "bg-lavender-100 text-lavender-700",
  },
  {
    title: "Daily Mood Tracker and Journal",
    description:
      "Track daily moods privately, write personal reflections, receive positive affirmations, and view weekly and monthly charts.",
    to: "/mood-tracker",
    icon: SmilePlus,
    badge: "Private & Visual",
    gradient: "from-calmblue-50 via-white to-lavender-100/80",
    iconBg: "bg-calmblue-100 text-calmblue-700",
  },
];

export default function HomePage() {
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
                <span>MINDCARE • Mental Health Awareness & Support</span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
                Your Mind Matters.{" "}
                <span className="bg-gradient-to-r from-lavender-700 via-calmblue-700 to-pastelgreen-700 bg-clip-text text-transparent">
                  Your Feelings Matter.
                </span>
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Welcome to a calm, judgment-free space built to help you understand emotional
                well-being, practice everyday stress-relief exercises, listen to soothing soundscapes,
                reflect privately on your mood, and connect with verified Indian support helplines.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link to="/exercises" className="btn-primary">
                  Start Breathing Exercise
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/helplines" className="btn-secondary">
                  <PhoneCall className="h-4 w-4 text-calmblue-700" />
                  Find Verified Helplines
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/80 bg-white/85 p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pastelgreen-100 text-pastelgreen-700">
                    <HeartPulse className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Gentle Daily Check-In</p>
                    <p className="text-xs text-slate-500">Accessible, private & non-diagnostic</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl bg-lavender-50 p-3">
                    <p className="font-bold text-lavender-700">8 Guided Exercises</p>
                    <p className="mt-0.5 text-slate-600">Breathing, sleep & 5-min resets</p>
                  </div>
                  <div className="rounded-xl bg-calmblue-50 p-3">
                    <p className="font-bold text-calmblue-700">14+ Verified Lines</p>
                    <p className="mt-0.5 text-slate-600">Official Indian helplines</p>
                  </div>
                  <div className="rounded-xl bg-pastelgreen-50 p-3">
                    <p className="font-bold text-pastelgreen-700">11 Topic Guides</p>
                    <p className="mt-0.5 text-slate-600">Simple, practical coping steps</p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="font-bold text-slate-800">Private Journal</p>
                    <p className="mt-0.5 text-slate-600">Weekly & monthly mood charts</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-pastelgreen-700" />
                  <span>Emergency contacts & awareness guides require no account.</span>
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
                Explore MINDCARE Support Pillars
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Choose any pillar below to open its interactive space.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className={`group glass-card flex flex-col justify-between bg-gradient-to-br ${card.gradient} p-6 hover:-translate-y-1 hover:border-lavender-200 hover:shadow-md ${
                    index === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl ${card.iconBg} transition-transform group-hover:scale-105`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-600 shadow-sm">
                        {card.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-lavender-700">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-lavender-700">
                    <span>Open {card.title.split(" ")[0]}</span>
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
