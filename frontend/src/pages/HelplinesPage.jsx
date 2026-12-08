import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
} from "lucide-react";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import EmergencyBanner from "../components/EmergencyBanner";
import { useNavigate } from "react-router-dom";

const CATEGORIES = [
  "All",
  "Mental Health",
  "Emergency",
  "Ambulance",
  "Student Support",
  "Women's Support",
  "Child Support",
  "Suicide Prevention",
];

// Verified static backup ensuring emergency numbers remain accessible even if backend is waking up
const VERIFIED_FALLBACK_HELPLINES = [
  {
    id: "fallback-telemanas",
    name: "Tele-MANAS (National Tele Mental Health Programme)",
    phone_primary: "14416",
    phone_secondary: "1800-891-4416",
    category: "Mental Health",
    location: "All India (National)",
    availability: "24/7",
    languages: "20+ Indian Languages & English",
    description:
      "Free, round-the-clock tele-mental health counselling and referral support by the Ministry of Health and Family Welfare.",
    website_url: "https://telemanas.mohfw.gov.in/",
    official_source_name: "Ministry of Health and Family Welfare (MoHFW), Government of India",
    official_source_url: "https://telemanas.mohfw.gov.in/",
    last_verified_at: "2026-12-08",
    is_verified: true,
  },
  {
    id: "fallback-112",
    name: "Emergency Response Support System (ERSS)",
    phone_primary: "112",
    phone_secondary: "",
    category: "Emergency",
    location: "All India (National)",
    availability: "24/7",
    languages: "All Regional Languages, Hindi & English",
    description: "Nationwide emergency assistance for immediate Police, Fire, and Health support.",
    website_url: "https://www.india.gov.in/",
    official_source_name: "Ministry of Home Affairs, Government of India",
    official_source_url: "https://www.india.gov.in/",
    last_verified_at: "2026-12-08",
    is_verified: true,
  },
  {
    id: "fallback-102",
    name: "National Ambulance Service",
    phone_primary: "102",
    phone_secondary: "108",
    category: "Ambulance",
    location: "All India (National)",
    availability: "24/7",
    languages: "Regional Languages, Hindi & English",
    description: "Toll-free emergency ambulance assistance across India.",
    website_url: "https://www.nhm.gov.in/",
    official_source_name: "National Health Mission (MoHFW), Government of India",
    official_source_url: "https://www.nhm.gov.in/",
    last_verified_at: "2026-12-08",
    is_verified: true,
  },
];

export default function HelplinesPage() {
  const { isAuthenticated, isFavorite, toggleFavorite } = useAuth();
  const navigate = useNavigate();

  const [helplines, setHelplines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [copiedId, setCopiedId] = useState("");

  useEffect(() => {
    setLoading(true);
    api
      .get("/helplines")
      .then((res) => setHelplines(res.helplines || []))
      .catch(() => setHelplines(VERIFIED_FALLBACK_HELPLINES))
      .finally(() => setLoading(false));
  }, []);

  const locationOptions = useMemo(() => {
    const locs = new Set(["All"]);
    helplines.forEach((h) => {
      if (h.location) locs.add(h.location);
    });
    return Array.from(locs);
  }, [helplines]);

  const filtered = useMemo(() => {
    return helplines.filter((h) => {
      if (selectedCategory !== "All" && h.category !== selectedCategory) return false;
      if (selectedLocation !== "All" && h.location !== selectedLocation) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const text = `${h.name} ${h.phone_primary} ${h.phone_secondary} ${h.category} ${h.location} ${h.description} ${h.official_source_name}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [helplines, selectedCategory, selectedLocation, search]);

  const handleCopy = async (id, phone) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedId(id);
      setTimeout(() => setCopiedId(""), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleFavorite = async (id) => {
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }
    try {
      await toggleFavorite("helpline", id);
    } catch {
      // Silent fallback if backend request fails
    }
  };

  const cleanTel = (num) => num.replace(/[^+\d]/g, "");

  return (
    <div className="mindcare-container space-y-8 py-8 sm:py-10">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-calmblue-100 px-3 py-1 text-xs font-semibold text-calmblue-700">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Verified Indian Support Directory • Publicly Accessible</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">
          Mental Health Helpline Directory
        </h1>
        <p className="max-w-2xl text-sm text-slate-600">
          Every listing shows its verified official source and last verification date. No account
          is needed to search or call any helpline.
        </p>
      </div>

      <EmergencyBanner compact />

      {/* Search & Filters */}
      <div className="glass-card space-y-4 p-5">
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by helpline name, number, student, women, crisis..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 focus:border-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-100"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by location"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-100"
            >
              {locationOptions.map((loc) => (
                <option key={loc} value={loc}>
                  {loc === "All" ? "All Locations (India)" : loc}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by support category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-lavender-400 focus:outline-none focus:ring-2 focus:ring-lavender-100"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All" ? "All Support Categories" : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? "bg-lavender-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-lavender-100 hover:text-lavender-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="glass-card h-52 animate-pulse bg-white/60 p-6" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-card p-10 text-center">
          <p className="text-base font-bold text-slate-800">No helplines match your filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedCategory("All");
              setSelectedLocation("All");
            }}
            className="btn-secondary mt-4 text-xs"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((item) => {
            const saved = isFavorite("helpline", item.id);
            return (
              <article
                key={item.id}
                className="glass-card flex flex-col justify-between p-6 hover:border-calmblue-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-lavender-100 px-2.5 py-1 text-[11px] font-bold text-lavender-700">
                        {item.category}
                      </span>
                      {item.is_verified && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-pastelgreen-100 px-2.5 py-1 text-[11px] font-semibold text-pastelgreen-700">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleFavorite(item.id)}
                      aria-label={saved ? "Remove from saved helplines" : "Save helpline"}
                      className={`rounded-xl p-2 transition ${
                        saved
                          ? "bg-lavender-100 text-lavender-700"
                          : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      }`}
                    >
                      <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
                    </button>
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-slate-900">{item.name}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-calmblue-600" />
                      {item.location}
                    </span>
                    <span>Hours: {item.availability}</span>
                  </div>
                </div>

                <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`tel:${cleanTel(item.phone_primary)}`}
                      className="btn-primary py-2 text-xs"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      Call {item.phone_primary}
                    </a>

                    {item.phone_secondary && (
                      <a
                        href={`tel:${cleanTel(item.phone_secondary)}`}
                        className="btn-secondary py-2 text-xs"
                      >
                        <PhoneCall className="h-3.5 w-3.5 text-calmblue-700" />
                        Alt: {item.phone_secondary}
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.phone_primary)}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-pastelgreen-700" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                    <a
                      href={item.official_source_url || item.website_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-calmblue-700 hover:underline"
                    >
                      Source: {item.official_source_name}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <span>Last verified: {item.last_verified_at}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
