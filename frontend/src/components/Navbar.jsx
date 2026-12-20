import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Globe,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
  Wind,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar({ onOpenEmergency, onOpenGrounding }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, isAdmin, user, signOut } = useAuth();
  const { lang, toggleLanguage, t } = useLanguage();
  const { isEvening, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const navLinks = [
    { to: "/", label: t.nav.home },
    { to: "/exercises", label: t.nav.exercises },
    { to: "/helplines", label: t.nav.helplines },
    { to: "/awareness", label: t.nav.awareness },
    { to: "/music", label: t.nav.music },
    { to: "/mood-tracker", label: t.nav.mood },
    { to: "/self-check", label: t.nav.selfCheck },
  ];

  const handleLogout = async () => {
    await signOut();
    setMobileOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-lavender-100/80 bg-white/85 backdrop-blur-lg">
      <div className="mindcare-container flex h-16 items-center justify-between gap-2">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-lavender-600 to-calmblue-500 text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-base font-extrabold tracking-tight text-slate-900">
              MINDCARE
            </span>
            <span className="hidden text-[10px] font-medium text-slate-500 xl:block">
              {t.brandSubtitle}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold transition xl:text-sm ${
                  isActive
                    ? "bg-lavender-100 text-lavender-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            title={isEvening ? "Switch to Day Light" : "Switch to Evening Calm (Low-Light)"}
            aria-label={isEvening ? "Switch to Day Light" : "Switch to Evening Calm mode"}
            className="rounded-xl border border-slate-200 bg-white p-1.5 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700"
          >
            {isEvening ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            title="Switch language between English and Kannada"
            aria-label="Switch language between English and Kannada"
            className="inline-flex items-center gap-1 rounded-xl border border-lavender-200 bg-lavender-50/70 px-2.5 py-1.5 text-xs font-bold text-lavender-700 transition hover:bg-lavender-100"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === "en" ? "ಕನ್ನಡ" : "EN"}</span>
          </button>

          <button
            type="button"
            onClick={onOpenGrounding}
            className="hidden items-center gap-1 rounded-xl border border-calmblue-200 bg-calmblue-50 px-2.5 py-1.5 text-xs font-semibold text-calmblue-700 transition hover:bg-calmblue-100 sm:inline-flex"
          >
            <Wind className="h-3.5 w-3.5" />
            <span>{t.nav.overwhelmedBtn}</span>
          </button>

          <button
            type="button"
            onClick={onOpenEmergency}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.nav.crisisHelp}</span>
            <span className="sm:hidden">14416</span>
          </button>

          <div className="hidden items-center gap-1.5 md:flex">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-lavender-200 hover:bg-lavender-50"
                >
                  <LayoutDashboard className="h-3.5 w-3.5 text-lavender-600" />
                  <span>{user?.full_name?.split(" ")[0] || t.nav.dashboard}</span>
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1 rounded-xl bg-pastelgreen-100 px-3 py-1.5 text-xs font-semibold text-pastelgreen-700 hover:bg-pastelgreen-200"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{t.nav.admin}</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  title={t.nav.logout}
                  className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-lavender-600 to-calmblue-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:opacity-95"
              >
                <User className="h-3.5 w-3.5" />
                <span>{t.nav.signIn}</span>
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 lg:hidden">
          <div className="mindcare-container flex flex-col gap-1 px-0">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-lavender-100 text-lavender-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="btn-secondary text-xs"
                  >
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    {t.nav.dashboard}
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center gap-1 rounded-xl bg-pastelgreen-100 px-3 py-2 text-xs font-semibold text-pastelgreen-700"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {t.nav.admin}
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn-secondary text-xs text-rose-600"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    {t.nav.logout}
                  </button>
                </>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full text-xs"
                >
                  <HeartHandshake className="h-4 w-4" />
                  {t.nav.signIn}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
