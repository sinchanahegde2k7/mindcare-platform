import { useEffect, useState } from "react";
import { Check, Pause, PhoneCall, Play, Sparkles, Wind, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const GROUNDING_STEPS = [
  {
    num: 5,
    en: "Notice 5 calm objects or colors you can see around you",
    kn: "ನಿಮ್ಮ ಸುತ್ತಲೂ ಕಾಣುವ 5 ಶಾಂತ ವಸ್ತುಗಳು ಅಥವಾ ಬಣ್ಣಗಳನ್ನು ಗಮನಿಸಿ",
  },
  {
    num: 4,
    en: "Feel 4 things touching you (feet on floor, chair, clothes, cool air)",
    kn: "ನಿಮ್ಮನ್ನು ಸ್ಪರ್ಶಿಸುತ್ತಿರುವ 4 ಅನುಭವಗಳನ್ನು ಗಮನಿಸಿ (ನೆಲದ ಮೇಲಿನ ಪಾದಗಳು, ಕುರ್ಚಿ, ಗಾಳಿ)",
  },
  {
    num: 3,
    en: "Listen for 3 gentle sounds nearby or far away",
    kn: "ಹತ್ತಿರದ ಅಥವಾ ದೂರದ 3 ಮೃದುವಾದ ಶಬ್ದಗಳನ್ನು ಕೇಳಿಸಿಕೊಳ್ಳಿ",
  },
  {
    num: 2,
    en: "Notice 2 slow breaths moving in and out of your chest",
    kn: "ನಿಮ್ಮ ಎದೆಯೊಳಗೆ ಹೋಗಿ ಬರುವ 2 ನಿಧಾನ ಉಸಿರುಗಳನ್ನು ಗಮನಿಸಿ",
  },
  {
    num: 1,
    en: "Remind yourself of 1 kind truth: 'This moment will pass; I am safe right now.'",
    kn: "1 ಸೌಮ್ಯ ಸತ್ಯವನ್ನು ನೆನಪಿಸಿಕೊಳ್ಳಿ: 'ಈ ಕ್ಷಣ ಕಳೆದುಹೋಗುತ್ತದೆ; ನಾನು ಈಗ ಸುರಕ್ಷಿತವಾಗಿದ್ದೇನೆ.'",
  },
];

export default function GroundingModal({ isOpen, onClose }) {
  const { lang, t } = useLanguage();
  const isKn = lang === "kn";

  const [running, setRunning] = useState(true);
  const [inhaling, setInhaling] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [checkedSteps, setCheckedSteps] = useState([]);

  useEffect(() => {
    if (!isOpen) return;
    setRunning(true);
    setInhaling(true);
    setSecondsLeft(4);
    setCheckedSteps([]);

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !running) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setInhaling((wasInhaling) => {
            const nextInhale = !wasInhaling;
            setSecondsLeft(nextInhale ? 4 : 6);
            return nextInhale;
          });
          return prev;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, running]);

  if (!isOpen) return null;

  const toggleStep = (num) => {
    setCheckedSteps((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="grounding-modal-title"
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-lavender-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender-100 px-3 py-1 text-xs font-semibold text-lavender-700">
              <Wind className="h-3.5 w-3.5" />
              {t.grounding.badge}
            </span>
            <h2 id="grounding-modal-title" className="mt-2 text-2xl font-extrabold text-slate-900">
              {t.grounding.title}
            </h2>
            <p className="mt-1 text-xs text-slate-600">{t.grounding.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close grounding overlay"
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 grid items-center gap-6 md:grid-cols-12">
          {/* Slow 4-6 Breathing Circle */}
          <div className="flex flex-col items-center rounded-2xl border border-lavender-100 bg-gradient-to-br from-lavender-50 to-calmblue-50 p-6 md:col-span-5">
            <div className="relative flex h-44 w-44 items-center justify-center">
              <div
                className="absolute inset-2 rounded-full bg-gradient-to-br from-lavender-300/60 to-calmblue-300/60 blur-lg transition-transform duration-1000 ease-in-out"
                style={{ transform: `scale(${running ? (inhaling ? 1.2 : 0.85) : 1})` }}
              />
              <div
                className="relative flex h-32 w-32 flex-col items-center justify-center rounded-full border-4 border-white/80 bg-gradient-to-br from-lavender-600 to-calmblue-500 text-white shadow-md transition-transform duration-1000 ease-in-out"
                style={{ transform: `scale(${running ? (inhaling ? 1.2 : 0.85) : 1})` }}
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  {inhaling ? t.grounding.inhale : t.grounding.exhale}
                </span>
                <span className="text-2xl font-extrabold">{secondsLeft}s</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="btn-secondary mt-4 py-1.5 text-xs"
            >
              {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{running ? t.exercises.pause : t.exercises.resume}</span>
            </button>
          </div>

          {/* Interactive 5-4-3-2-1 Grounding */}
          <div className="space-y-2.5 md:col-span-7">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <Sparkles className="h-3.5 w-3.5 text-lavender-600" />
              {t.grounding.stepsHeading}
            </p>
            {GROUNDING_STEPS.map((item) => {
              const done = checkedSteps.includes(item.num);
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => toggleStep(item.num)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-xs transition ${
                    done
                      ? "border-pastelgreen-300 bg-pastelgreen-50 text-slate-700"
                      : "border-slate-200 bg-white text-slate-800 hover:border-lavender-300"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      done
                        ? "bg-pastelgreen-500 text-white"
                        : "bg-lavender-100 text-lavender-700"
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : item.num}
                  </span>
                  <span className={done ? "line-through opacity-80" : ""}>
                    {isKn ? item.kn : item.en}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Direct Human Support Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50/80 p-4">
          <p className="text-xs font-medium text-slate-700">{t.grounding.humanNote}</p>
          <div className="flex flex-wrap gap-2">
            <a
              href="tel:14416"
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              {t.emergency.telemanas}
            </a>
            <a
              href="tel:112"
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-300 bg-white px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              {t.emergency.emergency112}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
