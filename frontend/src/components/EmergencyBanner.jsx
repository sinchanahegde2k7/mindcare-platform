import { AlertTriangle, PhoneCall, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";

export default function EmergencyBanner({ compact = false }) {
  return (
    <section
      aria-label="Emergency Mental Health Support"
      className={`rounded-2xl border border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-lavender-50 ${
        compact ? "p-4" : "p-6"
      } shadow-sm`}
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>Immediate Emergency & Crisis Support (India)</span>
          </div>
          <h3 className="text-base font-bold text-slate-900 sm:text-lg">
            If you or someone you know is in immediate danger or thinking of self-harm
          </h3>
          <p className="max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm">
            Please reach out immediately to emergency services or trained human counsellors.
            MINDCARE does not use automated AI for crisis intervention and never replaces medical care.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="tel:14416"
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Tele-MANAS: 14416</span>
          </a>
          <a
            href="tel:112"
            className="inline-flex items-center gap-2 rounded-xl border border-rose-300 bg-white px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
          >
            <AlertTriangle className="h-4 w-4" />
            <span>Emergency: 112</span>
          </a>
          <Link
            to="/helplines"
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            All Verified Helplines
          </Link>
        </div>
      </div>
    </section>
  );
}
