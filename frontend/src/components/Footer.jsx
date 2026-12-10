import { Heart, Lock, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-16 border-t border-lavender-100 bg-white/80 py-10">
      <div className="mindcare-container space-y-6">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <p className="text-base font-extrabold text-slate-900">MINDCARE</p>
            <p className="mt-1 text-xs font-medium text-lavender-700">
              {t.footer.tagline}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {t.footer.about}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t.footer.explore}
            </p>
            <div className="grid grid-cols-2 gap-1.5 text-xs text-slate-600">
              <Link to="/exercises" className="hover:text-lavender-700">{t.nav.exercises}</Link>
              <Link to="/helplines" className="hover:text-lavender-700">{t.nav.helplines}</Link>
              <Link to="/awareness" className="hover:text-lavender-700">{t.nav.awareness}</Link>
              <Link to="/music" className="hover:text-lavender-700">{t.nav.music}</Link>
              <Link to="/mood-tracker" className="hover:text-lavender-700">{t.nav.mood}</Link>
              <Link to="/self-check" className="hover:text-lavender-700">{t.nav.selfCheck}</Link>
              <Link to="/auth" className="hover:text-lavender-700">{t.nav.signIn}</Link>
            </div>
          </div>

          <div className="space-y-2 rounded-2xl border border-pastelgreen-100 bg-pastelgreen-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-pastelgreen-700">
              <ShieldCheck className="h-4 w-4" />
              <span>{t.footer.careTitle}</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-600">
              {t.footer.careDesc}
            </p>
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
              <Lock className="h-3.5 w-3.5 text-lavender-600" />
              <span>{t.footer.privacyLine}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-5 text-xs text-slate-500 sm:flex-row">
          <p className="flex items-center gap-1">
            Built with <Heart className="h-3.5 w-3.5 text-rose-500" /> for accessible mental well-being.
          </p>
          <p>
            24/7 India Support:{" "}
            <a href="tel:14416" className="font-semibold text-rose-600">{t.emergency.telemanas}</a> •{" "}
            <a href="tel:112" className="font-semibold text-slate-700">{t.emergency.emergency112}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
