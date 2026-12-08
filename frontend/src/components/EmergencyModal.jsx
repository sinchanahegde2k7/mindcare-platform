import { ExternalLink, PhoneCall, ShieldAlert, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function EmergencyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
    >
      <div className="w-full max-w-lg rounded-3xl border border-rose-100 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h2 id="emergency-modal-title" className="text-lg font-bold text-slate-900">
                Immediate Crisis & Emergency Support
              </h2>
              <p className="text-xs text-slate-500">Free, confidential human support in India</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close emergency dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          If you are experiencing immediate danger, intense overwhelm, or thoughts of self-harm,
          please contact emergency services or a verified mental health professional right away.
        </p>

        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between rounded-2xl border border-rose-200 bg-rose-50/70 p-4">
            <div>
              <p className="text-sm font-bold text-slate-900">Tele-MANAS (Gov. of India)</p>
              <p className="text-xs text-slate-600">24/7 Free Mental Health Helpline • 1800-891-4416</p>
            </div>
            <a
              href="tel:14416"
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
            >
              <PhoneCall className="h-4 w-4" />
              14416
            </a>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div>
              <p className="text-sm font-bold text-slate-900">Emergency Assistance (ERSS)</p>
              <p className="text-xs text-slate-600">Nationwide Police, Fire & Medical Emergency (24/7)</p>
            </div>
            <a
              href="tel:112"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <PhoneCall className="h-4 w-4" />
              112
            </a>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div>
              <p className="text-sm font-bold text-slate-900">National Ambulance Service</p>
              <p className="text-xs text-slate-600">Emergency medical transport (24/7)</p>
            </div>
            <a
              href="tel:102"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              <PhoneCall className="h-4 w-4" />
              102
            </a>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <a
            href="https://telemanas.mohfw.gov.in/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-calmblue-700 hover:underline"
          >
            Official Tele-MANAS Portal
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <Link
            to="/helplines"
            onClick={onClose}
            className="btn-secondary py-2 text-xs"
          >
            Browse Full Helpline Directory
          </Link>
        </div>
      </div>
    </div>
  );
}
