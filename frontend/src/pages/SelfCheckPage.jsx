import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Info,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { evaluateSelfCheck, SELF_CHECK_QUESTIONS } from "../data/selfCheck";
import { useLanguage } from "../context/LanguageContext";
import EmergencyBanner from "../components/EmergencyBanner";

const STEP_TITLES = [
  { en: "Part 1: Mood, Energy & Sleep", kn: "ಭಾಗ 1: ಮನಸ್ಥಿತಿ, ಶಕ್ತಿ ಮತ್ತು ನಿದ್ರೆ" },
  { en: "Part 2: Focus, Stress & Daily Load", kn: "ಭಾಗ 2: ಗಮನ, ಒತ್ತಡ ಮತ್ತು ದೈನಂದಿನ ಭಾರ" },
  { en: "Part 3: Connection & Self-Trust", kn: "ಭಾಗ 3: ಸಂಪರ್ಕ ಮತ್ತು ಆತ್ಮವಿಶ್ವಾಸ" },
];

export default function SelfCheckPage() {
  const { lang, t } = useLanguage();
  const isKn = lang === "kn";

  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(() => {
    try {
      const saved = localStorage.getItem("mindcare_last_self_check");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [errorMsg, setErrorMsg] = useState("");

  const stepQuestions = useMemo(
    () => SELF_CHECK_QUESTIONS.filter((q) => q.step === step),
    [step]
  );

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = SELF_CHECK_QUESTIONS.length;
  const stepComplete = stepQuestions.every((q) => answers[q.id] !== undefined);

  useEffect(() => {
    setErrorMsg("");
  }, [step, answers]);

  const handleSelect = (qId, score) => {
    setAnswers((prev) => ({ ...prev, [qId]: score }));
  };

  const handleNext = () => {
    if (!stepComplete) {
      setErrorMsg(
        isKn
          ? "ಮುಂದುವರಿಯುವ ಮೊದಲು ಈ ಭಾಗದ ಎಲ್ಲಾ 4 ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ."
          : "Please select an answer for all 4 questions in this section before continuing."
      );
      return;
    }
    if (step < 3) {
      setStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const evaluated = evaluateSelfCheck(answers);
      setResult(evaluated);
      try {
        localStorage.setItem("mindcare_last_self_check", JSON.stringify(evaluated));
      } catch {
        // Ignore storage errors
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setStep(1);
    setResult(null);
    setErrorMsg("");
    try {
      localStorage.removeItem("mindcare_last_self_check");
    } catch {
      // Ignore storage errors
    }
  };

  const dimensionCards = result
    ? [
        {
          label: isKn ? "ಮನಸ್ಥಿತಿ ಮತ್ತು ಶಕ್ತಿ" : "Mood & Energy",
          val: result.subScores.mood,
          max: 9,
          bar: "bg-lavender-500",
        },
        {
          label: isKn ? "ನಿದ್ರೆ ಮತ್ತು ಆಲೋಚನೆ" : "Sleep & Overthinking",
          val: result.subScores.sleep,
          max: 9,
          bar: "bg-calmblue-500",
        },
        {
          label: isKn ? "ದೈನಂದಿನ ಒತ್ತಡ ಮತ್ತು ಗಮನ" : "Stress & Focus",
          val: result.subScores.stress,
          max: 9,
          bar: "bg-amber-500",
        },
        {
          label: isKn ? "ಸಂಪರ್ಕ ಮತ್ತು ಆತ್ಮವಿಶ್ವಾಸ" : "Connection & Confidence",
          val: result.subScores.connection,
          max: 9,
          bar: "bg-pastelgreen-500",
        },
      ]
    : [];

  return (
    <div className="mindcare-container space-y-8 py-8 sm:py-10">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-lavender-100 px-3 py-1 text-xs font-semibold text-lavender-700">
          <ClipboardCheck className="h-3.5 w-3.5" />
          <span>{t.selfCheck.badge}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">{t.selfCheck.title}</h1>
        <p className="max-w-2xl text-sm text-slate-600">{t.selfCheck.subtitle}</p>
      </div>

      {/* Non-AI / Non-Diagnostic Notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-calmblue-200 bg-calmblue-50/80 p-4 text-xs text-slate-700">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-calmblue-700" />
        <p>{t.selfCheck.disclaimer}</p>
      </div>

      {result ? (
        /* RESULTS VIEW */
        <div className="space-y-6">
          <section className="glass-card border-lavender-200 bg-gradient-to-br from-white via-lavender-50/60 to-calmblue-50/60 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="space-y-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${result.tier.colorClass}`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {isKn ? result.tier.badgeKn : result.tier.badge}
                </span>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {isKn ? result.tier.titleKn : result.tier.title}
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
                  {isKn ? result.tier.summaryKn : result.tier.summary}
                </p>
              </div>

              <div className="shrink-0 rounded-2xl border border-white bg-white/90 px-6 py-4 text-center shadow-sm">
                <p className="text-xs font-semibold text-slate-500">
                  {isKn ? "ಒಟ್ಟು ಒತ್ತಡದ ಅಂಕ" : "Rule-Based Strain Score"}
                </p>
                <p className="mt-1 text-3xl font-extrabold text-lavender-700">
                  {result.totalScore}{" "}
                  <span className="text-base font-semibold text-slate-400">
                    / {result.maxScore}
                  </span>
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  {isKn ? "(ಕಡಿಮೆ ಅಂಕ = ಹೆಚ್ಚು ಶಾಂತ)" : "(Lower score = calmer balance)"}
                </p>
              </div>
            </div>

            {/* 4 Dimension Bars */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {dimensionCards.map((dim) => {
                const pct = Math.round((dim.val / dim.max) * 100);
                return (
                  <div key={dim.label} className="rounded-xl border border-slate-100 bg-white/90 p-3.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                      <span>{dim.label}</span>
                      <span>
                        {dim.val}/{dim.max}
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${dim.bar} transition-all duration-500`}
                        style={{ width: `${Math.max(8, pct)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {result.tier.showUrgentSupport && <EmergencyBanner />}

          {/* Tailored Rule-Based Recommendations */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                  <Sparkles className="h-5 w-5 text-lavender-600" />
                  {t.selfCheck.suggestionsTitle}
                </h2>
                <p className="text-xs text-slate-500">{t.selfCheck.suggestionsSub}</p>
              </div>
              <button type="button" onClick={handleRetake} className="btn-secondary text-xs">
                <RotateCcw className="h-3.5 w-3.5" />
                {t.selfCheck.retake}
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {result.recommendations.map((rec) => (
                <div
                  key={rec.key}
                  className={`glass-card flex flex-col justify-between border bg-gradient-to-br ${rec.accent} p-5`}
                >
                  <div>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-lavender-700 shadow-sm">
                      {isKn ? rec.categoryKn : rec.category}
                    </span>
                    <h3 className="mt-3 text-base font-bold text-slate-900">
                      {isKn ? rec.titleKn : rec.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {isKn ? rec.reasonKn : rec.reason}
                    </p>
                  </div>
                  <div className="mt-5">
                    <Link to={rec.to} className="btn-primary w-full py-2 text-xs">
                      {isKn ? rec.ctaKn : rec.cta}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        /* QUESTIONNAIRE FLOW */
        <div className="glass-card space-y-6 p-6 sm:p-8">
          {/* Progress Header */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600">
              <span>{isKn ? STEP_TITLES[step - 1].kn : STEP_TITLES[step - 1].en}</span>
              <span>
                {answeredCount} / {totalQuestions} {isKn ? "ಉತ್ತರಿಸಲಾಗಿದೆ" : "answered"}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-lavender-600 to-calmblue-500 transition-all duration-300"
                style={{ width: `${Math.round((step / 3) * 100)}%` }}
              />
            </div>
          </div>

          {/* Step Questions */}
          <div className="space-y-5">
            {stepQuestions.map((q, idx) => {
              const qNumber = (step - 1) * 4 + idx + 1;
              const selectedScore = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-100 bg-white/85 p-4 sm:p-5"
                >
                  <p className="text-sm font-bold text-slate-900 sm:text-base">
                    {qNumber}. {isKn ? q.questionKn : q.question}
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt) => {
                      const active = selectedScore === opt.score;
                      return (
                        <button
                          key={opt.score}
                          type="button"
                          onClick={() => handleSelect(q.id, opt.score)}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition sm:text-sm ${
                            active
                              ? "border-lavender-500 bg-lavender-50 font-semibold text-lavender-700 ring-2 ring-lavender-200"
                              : "border-slate-200 bg-white text-slate-700 hover:border-lavender-200 hover:bg-slate-50"
                          }`}
                        >
                          {isKn ? opt.labelKn : opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {errorMsg && (
            <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {errorMsg}
            </p>
          )}

          {/* Step Navigation */}
          <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((prev) => Math.max(1, prev - 1))}
              className="btn-secondary disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.selfCheck.back}
            </button>

            <button type="button" onClick={handleNext} className="btn-primary">
              {step < 3 ? t.selfCheck.next : t.selfCheck.seeResults}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-pastelgreen-700" />
            <span>{t.selfCheck.privacyNote}</span>
          </p>
        </div>
      )}
    </div>
  );
}
