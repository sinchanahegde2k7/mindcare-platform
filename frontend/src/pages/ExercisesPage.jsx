import { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Video,
  Volume2,
  VolumeX,
  Wind,
  X,
} from "lucide-react";
import { api } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useAudio } from "../context/AudioContext";
import { useLanguage } from "../context/LanguageContext";

const EXERCISES = [
  {
    id: "deep-breathing",
    title: "Deep Breathing Exercise",
    category: "Breathing",
    durationSeconds: 180,
    cycle: [
      { label: "Inhale Slowly", seconds: 4, scale: 1.28, hint: "Breathe gently through your nose." },
      { label: "Hold Softly", seconds: 2, scale: 1.28, hint: "Relax your shoulders." },
      { label: "Exhale Smoothly", seconds: 6, scale: 0.86, hint: "Release tension through your mouth." },
    ],
    steps: [
      "Sit comfortably with your feet resting flat on the floor.",
      "Place one hand on your belly and soften your shoulders.",
      "Follow the expanding circle: inhale for 4 seconds, pause for 2, exhale for 6.",
      "Notice your heartbeat and thoughts gradually slowing down.",
    ],
  },
  {
    id: "4-7-8-breathing",
    title: "4-7-8 Breathing Technique",
    category: "Breathing",
    durationSeconds: 240,
    cycle: [
      { label: "Inhale", seconds: 4, scale: 1.3, hint: "Quietly breathe in through your nose." },
      { label: "Hold Breath", seconds: 7, scale: 1.3, hint: "Keep your jaw and chest relaxed." },
      { label: "Exhale Gently", seconds: 8, scale: 0.82, hint: "Exhale slowly with a soft whoosh." },
    ],
    steps: [
      "Rest the tip of your tongue lightly behind your upper front teeth.",
      "Inhale quietly through your nose for 4 seconds.",
      "Hold the breath comfortably for 7 seconds without straining.",
      "Exhale completely and steadily for 8 seconds.",
    ],
  },
  {
    id: "guided-meditation",
    title: "Guided Meditation",
    category: "Meditation",
    durationSeconds: 300,
    cycle: [
      { label: "Breathe In Calm", seconds: 5, scale: 1.24, hint: "Notice the air entering gently." },
      { label: "Release & Observe", seconds: 5, scale: 0.88, hint: "Let thoughts drift past like clouds." },
    ],
    steps: [
      "Close or softly lower your gaze to reduce visual distraction.",
      "Bring attention to the natural rhythm of your breath without forcing it.",
      "Whenever your mind wanders to plans or worries, kindly guide focus back to the breath.",
      "End with one quiet sentence of gratitude toward yourself for pausing.",
    ],
  },
  {
    id: "stress-relief",
    title: "Stress-Relief Box Breathing",
    category: "Stress Relief",
    durationSeconds: 180,
    cycle: [
      { label: "Inhale", seconds: 4, scale: 1.25, hint: "Count steadily 1..2..3..4" },
      { label: "Hold", seconds: 4, scale: 1.25, hint: "Steady calm pause" },
      { label: "Exhale", seconds: 4, scale: 0.85, hint: "Let go of tightness" },
      { label: "Rest", seconds: 4, scale: 0.85, hint: "Wait calmly before next breath" },
    ],
    steps: [
      "Imagine tracing the four equal sides of a calm square.",
      "Inhale 4 seconds, hold 4 seconds, exhale 4 seconds, rest 4 seconds.",
      "Unclench your jaw and drop your shoulders away from your ears.",
      "Repeat for 3 minutes to steady your nervous system during busy moments.",
    ],
  },
  {
    id: "muscle-relaxation",
    title: "Progressive Muscle Relaxation",
    category: "Body Care",
    durationSeconds: 300,
    cycle: [
      { label: "Gently Tense", seconds: 5, scale: 1.2, hint: "Squeeze one muscle group gently." },
      { label: "Release & Melt", seconds: 7, scale: 0.85, hint: "Feel warmth and heaviness as you release." },
    ],
    steps: [
      "Start with your hands: clench lightly for 5 seconds, then release completely for 7 seconds.",
      "Move upward to shoulders: lift toward ears for 5 seconds, then drop them low.",
      "Scrunch facial muscles briefly, then soften your forehead, eyes, and jaw.",
      "Finish with your feet and calves, noticing the contrast between tension and ease.",
    ],
  },
  {
    id: "mindfulness-54321",
    title: "5-4-3-2-1 Mindfulness Grounding",
    category: "Mindfulness",
    durationSeconds: 180,
    cycle: [
      { label: "Notice Around You", seconds: 6, scale: 1.2, hint: "Observe with curiosity, not judgment." },
      { label: "Settle Into Now", seconds: 6, scale: 0.9, hint: "Feel your feet supported by the ground." },
    ],
    steps: [
      "5 Things You See: silently name five objects or colors around you.",
      "4 Things You Feel: notice fabric, chair support, cool air, or feet on the floor.",
      "3 Things You Hear: listen for distant traffic, fan hum, or birds.",
      "2 Things You Smell & 1 Thing You Taste (or one kind thought for yourself).",
    ],
  },
  {
    id: "sleep-relaxation",
    title: "Sleep Relaxation Body Scan",
    category: "Sleep",
    durationSeconds: 360,
    cycle: [
      { label: "Soft Inhale", seconds: 4, scale: 1.22, hint: "Welcome quiet rest." },
      { label: "Long Exhale", seconds: 8, scale: 0.82, hint: "Let your body sink into the bed." },
    ],
    steps: [
      "Lie down comfortably and dim nearby screens.",
      "Slowly sweep awareness from your toes, knees, hips, stomach, and chest.",
      "With every long 8-second exhale, imagine releasing the day's tasks.",
      "Pair with Sleep Music audio below if helpful for drifting off.",
    ],
  },
  {
    id: "five-minute-reset",
    title: "Five-Minute Relaxation Session",
    category: "Quick Reset",
    durationSeconds: 300,
    cycle: [
      { label: "Inhale Refresh", seconds: 4, scale: 1.26, hint: "Draw in steady energy." },
      { label: "Exhale Fatigue", seconds: 6, scale: 0.84, hint: "Breathe out mental clutter." },
    ],
    steps: [
      "Minute 1: Step away from notifications and roll your neck gently.",
      "Minutes 2–3: Follow the breathing circle with slow, unhurried breaths.",
      "Minute 4: Name one thing going okay right now.",
      "Minute 5: Choose just one calm next step before returning to your day.",
    ],
  },
];

const GUIDED_VIDEOS = [
  {
    id: "mdniy-pranayama",
    videoId: "N4gpVWjFG64",
    title: "Deep Breathing & Nadi Shodhana Pranayama",
    titleKn: "ಆಳವಾದ ಉಸಿರಾಟ ಮತ್ತು ನಾಡಿ ಶೋಧನ ಪ್ರಾಣಾಯಾಮ",
    channel: "Morarji Desai National Institute of Yoga (MDNIY)",
    category: "Breathing",
    duration: "2 min",
    description:
      "Official Government of India (AYUSH) guided demonstration on gentle deep breathing and alternate-nostril pranayama.",
  },
  {
    id: "nhs-breathing",
    videoId: "IYTZwBzjNC0",
    title: "Steps for Stress — Guided Breathing Exercise",
    titleKn: "ಒತ್ತಡ ನಿವಾರಣೆಗೆ ಮಾರ್ಗದರ್ಶಿತ ಉಸಿರಾಟ",
    channel: "NHS inform",
    category: "Breathing",
    duration: "3 min",
    description:
      "Clear, step-by-step clinical breathing routine to settle a racing heart and ease everyday stress.",
  },
  {
    id: "sunnybrook-box",
    videoId: "tEmt1Znux58",
    title: "Box Breathing Relaxation Technique",
    titleKn: "ಬಾಕ್ಸ್ ಬ್ರೀದಿಂಗ್ ವಿಶ್ರಾಂತಿ ತಂತ್ರ",
    channel: "Sunnybrook Hospital",
    category: "Breathing",
    duration: "4 min",
    description:
      "Hospital-guided four-count square breathing to calm anxiety and restore steady focus.",
  },
  {
    id: "yoga-quick-fix",
    videoId: "jOfshreyu4w",
    title: "Quick Stress Fix — 5-Minute Gentle Yoga",
    titleKn: "ತ್ವರಿತ ಒತ್ತಡ ನಿವಾರಣೆ — 5 ನಿಮಿಷದ ಯೋಗ",
    channel: "Yoga With Adriene",
    category: "Gentle Yoga",
    duration: "5 min",
    description:
      "Short beginner-friendly yoga sequence combining calm breathwork and gentle posture release.",
  },
  {
    id: "yoga-standing-reset",
    videoId: "LOmgwJhVDEg",
    title: "Standing Yoga Stretch — 10-Minute Full Body Reset",
    titleKn: "ನಿಂತು ಮಾಡುವ ಯೋಗ — 10 ನಿಮಿಷದ ದೇಹ ವಿಶ್ರಾಂತಿ",
    channel: "Yoga With Adriene",
    category: "Gentle Yoga",
    duration: "10 min",
    description:
      "No mat required—gentle standing stretches ideal after studying or sitting at a desk.",
  },
  {
    id: "yoga-stress-buster",
    videoId: "x18YTw4xaKk",
    title: "Stress Buster — 10-Minute Yoga for Stress Relief",
    titleKn: "ಒತ್ತಡ ನಿವಾರಕ — 10 ನಿಮಿಷದ ಸರಳ ಯೋಗ",
    channel: "Yoga With Adriene",
    category: "Gentle Yoga",
    duration: "10 min",
    description:
      "Beginner-paced mindful movement designed to unwind neck, shoulder, and mental tension.",
  },
];

function playSoftChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(528, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.95);
  } catch {
    // Ignore autoplay errors if AudioContext blocked
  }
}

export default function ExercisesPage() {
  const { isAuthenticated } = useAuth();
  const { currentTrack, playTrack, stopAudio, isPlaying } = useAudio();
  const { lang, t } = useLanguage();
  const isKn = lang === "kn";

  const [selectedId, setSelectedId] = useState(EXERCISES[0].id);
  const [videoCategory, setVideoCategory] = useState("All");
  const [activeVideo, setActiveVideo] = useState(null);
  const selectedExercise = useMemo(
    () => EXERCISES.find((e) => e.id === selectedId) || EXERCISES[0],
    [selectedId]
  );

  const [isRunning, setIsRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(selectedExercise.durationSeconds);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [phaseElapsed, setPhaseElapsed] = useState(0);
  const [chimeEnabled, setChimeEnabled] = useState(true);
  const [sessions, setSessions] = useState([]);
  const [completedBanner, setCompletedBanner] = useState("");
  const loggedThisRunRef = useRef(false);

  const isAmbientPlaying = currentTrack?.id === "exercise-ambient" && isPlaying;

  // Load progress from backend or localStorage
  useEffect(() => {
    if (isAuthenticated) {
      api
        .get("/exercises/progress")
        .then((res) => setSessions(res.sessions || []))
        .catch(() => {});
    } else {
      try {
        const local = JSON.parse(localStorage.getItem("mindcare_exercise_sessions") || "[]");
        setSessions(local);
      } catch {
        setSessions([]);
      }
    }
  }, [isAuthenticated]);

  // Reset when switching exercises
  useEffect(() => {
    setIsRunning(false);
    setSecondsLeft(selectedExercise.durationSeconds);
    setPhaseIndex(0);
    setPhaseElapsed(0);
    setCompletedBanner("");
    loggedThisRunRef.current = false;
  }, [selectedExercise]);

  const recordCompletion = async (exercise) => {
    if (loggedThisRunRef.current) return;
    loggedThisRunRef.current = true;
    setCompletedBanner(`Well done! You completed "${exercise.title}".`);
    if (isAuthenticated) {
      try {
        const res = await api.post("/exercises/progress", {
          exercise_type: exercise.title,
          duration_seconds: exercise.durationSeconds,
        });
        setSessions((prev) => [res.session, ...prev]);
      } catch {
        // Silent fallback
      }
    } else {
      const entry = {
        id: String(Date.now()),
        exercise_type: exercise.title,
        duration_seconds: exercise.durationSeconds,
        completed_at: new Date().toISOString(),
      };
      setSessions((prev) => {
        const updated = [entry, ...prev].slice(0, 20);
        localStorage.setItem("mindcare_exercise_sessions", JSON.stringify(updated));
        return updated;
      });
    }
  };

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));

      setPhaseElapsed((prevElapsed) => {
        const currentPhase = selectedExercise.cycle[phaseIndex];
        if (prevElapsed + 1 >= currentPhase.seconds) {
          const nextIdx = (phaseIndex + 1) % selectedExercise.cycle.length;
          setPhaseIndex(nextIdx);
          if (chimeEnabled) playSoftChime();
          return 0;
        }
        return prevElapsed + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, phaseIndex, selectedExercise, chimeEnabled]);

  useEffect(() => {
    if (isRunning && secondsLeft === 0) {
      setIsRunning(false);
      recordCompletion(selectedExercise);
    }
  }, [isRunning, secondsLeft, selectedExercise]);

  const handleToggleAmbient = () => {
    if (isAmbientPlaying) {
      stopAudio();
    } else {
      playTrack({
        id: "exercise-ambient",
        title: "Stillness Within (Exercise Soundscape)",
        category: "Meditation Music",
        audio_url: "/audio/meditation-music.wav",
      });
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(selectedExercise.durationSeconds);
    setPhaseIndex(0);
    setPhaseElapsed(0);
    setCompletedBanner("");
    loggedThisRunRef.current = false;
  };

  const currentPhase = selectedExercise.cycle[phaseIndex] || selectedExercise.cycle[0];
  const phaseRemaining = Math.max(1, currentPhase.seconds - phaseElapsed);
  const activeStepIndex = Math.min(
    selectedExercise.steps.length - 1,
    Math.floor(
      ((selectedExercise.durationSeconds - secondsLeft) / selectedExercise.durationSeconds) *
        selectedExercise.steps.length
    )
  );

  const totalMinutes = Math.round(
    sessions.reduce((acc, s) => acc + Number(s.duration_seconds || 0), 0) / 60
  );

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div className="mindcare-container space-y-8 py-8 sm:py-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-lavender-100 px-3 py-1 text-xs font-semibold text-lavender-700">
            <Wind className="h-3.5 w-3.5" />
            <span>{t.exercises.badge}</span>
          </div>
          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
            {t.exercises.title}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            {t.exercises.subtitle}
          </p>
        </div>

        <div className="glass-card flex items-center gap-4 px-4 py-3 text-xs">
          <div>
            <p className="text-slate-500">{t.exercises.sessionsCompleted}</p>
            <p className="text-lg font-extrabold text-lavender-700">{sessions.length}</p>
          </div>
          <div className="h-8 w-px bg-slate-200" />
          <div>
            <p className="text-slate-500">{t.exercises.mindfulMinutes}</p>
            <p className="text-lg font-extrabold text-pastelgreen-700">{totalMinutes} min</p>
          </div>
        </div>
      </div>

      {/* Exercise Selector Pills */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {EXERCISES.map((ex) => {
          const active = ex.id === selectedId;
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => setSelectedId(ex.id)}
              className={`rounded-2xl border p-3 text-left transition ${
                active
                  ? "border-lavender-400 bg-gradient-to-br from-lavender-50 to-calmblue-50 shadow-sm"
                  : "border-slate-200/80 bg-white/80 hover:border-lavender-200 hover:bg-white"
              }`}
            >
              <span className="text-[11px] font-semibold uppercase tracking-wide text-lavender-700">
                {ex.category}
              </span>
              <p className="mt-0.5 text-sm font-bold text-slate-900">{ex.title}</p>
              <p className="mt-1 text-[11px] text-slate-500">{Math.round(ex.durationSeconds / 60)} min</p>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Studio */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Breathing Circle + Controls */}
        <div className="glass-card flex flex-col items-center justify-between p-6 sm:p-8 lg:col-span-7">
          <div className="w-full text-center">
            <h2 className="text-xl font-bold text-slate-900">{selectedExercise.title}</h2>
            <p className="mt-1 text-xs text-slate-500">{currentPhase.hint}</p>
          </div>

          {/* Animated Breathing Circle */}
          <div className="relative my-8 flex h-64 w-64 items-center justify-center">
            <div
              className="absolute inset-4 rounded-full bg-gradient-to-br from-lavender-200/70 via-calmblue-200/60 to-pastelgreen-200/70 blur-xl transition-transform duration-1000 ease-in-out"
              style={{
                transform: `scale(${isRunning ? currentPhase.scale : 1})`,
              }}
            />
            <div
              className="relative flex h-44 w-44 flex-col items-center justify-center rounded-full border-4 border-white/90 bg-gradient-to-br from-lavender-500/90 via-calmblue-500/85 to-pastelgreen-500/85 text-white shadow-lg transition-transform duration-1000 ease-in-out"
              style={{
                transform: `scale(${isRunning ? currentPhase.scale : 1})`,
              }}
            >
              <span className="text-xs font-semibold uppercase tracking-wider opacity-90">
                {isRunning
                  ? t.exercises.phaseMap[currentPhase.label] || currentPhase.label
                  : t.exercises.ready}
              </span>
              <span className="mt-1 text-3xl font-extrabold">
                {isRunning ? `${phaseRemaining}s` : formatTime(secondsLeft)}
              </span>
              <span className="mt-1 text-[11px] opacity-85">
                {isRunning ? `Session ${formatTime(secondsLeft)}` : t.exercises.pressStart}
              </span>
            </div>
          </div>

          {completedBanner && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-pastelgreen-200 bg-pastelgreen-50 px-4 py-2.5 text-xs font-semibold text-pastelgreen-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{completedBanner}</span>
            </div>
          )}

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (secondsLeft === 0) handleReset();
                setIsRunning((prev) => !prev);
              }}
              className="btn-primary min-w-[130px]"
            >
              {isRunning ? (
                <>
                  <Pause className="h-4 w-4" />
                  {t.exercises.pause}
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  {secondsLeft < selectedExercise.durationSeconds && secondsLeft > 0
                    ? t.exercises.resume
                    : t.exercises.start}
                </>
              )}
            </button>

            <button type="button" onClick={handleReset} className="btn-secondary">
              <RotateCcw className="h-4 w-4" />
              {t.exercises.reset}
            </button>

            <button
              type="button"
              onClick={handleToggleAmbient}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                isAmbientPlaying
                  ? "border-pastelgreen-300 bg-pastelgreen-50 text-pastelgreen-700"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {isAmbientPlaying ? (
                <>
                  <Volume2 className="h-4 w-4" />
                  {t.exercises.soundOn}
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4" />
                  {t.exercises.soundOff}
                </>
              )}
            </button>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-600">
              <input
                type="checkbox"
                checked={chimeEnabled}
                onChange={(e) => setChimeEnabled(e.target.checked)}
                className="rounded text-lavender-600 focus:ring-lavender-500"
              />
              {t.exercises.phaseChime}
            </label>
          </div>
        </div>

        {/* Step-by-Step Instructions & Progress */}
        <div className="space-y-5 lg:col-span-5">
          <div className="glass-card p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Sparkles className="h-4 w-4 text-lavender-600" />
              {t.exercises.stepsTitle}
            </h3>
            <ol className="mt-4 space-y-3">
              {selectedExercise.steps.map((step, idx) => {
                const isActive = isRunning && idx === activeStepIndex;
                return (
                  <li
                    key={idx}
                    className={`flex gap-3 rounded-xl border p-3 text-sm transition ${
                      isActive
                        ? "border-lavender-300 bg-lavender-50/90 text-slate-900"
                        : "border-slate-100 bg-white/70 text-slate-600"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        isActive
                          ? "bg-lavender-600 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="glass-card p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Recent Completed Sessions</h3>
              <button
                type="button"
                onClick={() => recordCompletion(selectedExercise)}
                className="text-xs font-semibold text-lavender-700 hover:underline"
              >
                Mark Session Complete
              </button>
            </div>
            {sessions.length === 0 ? (
              <p className="mt-3 text-xs text-slate-500">
                Complete a session to track your calm minutes here.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {sessions.slice(0, 4).map((s) => (
                  <li
                    key={s.id}
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-slate-800">{s.exercise_type}</span>
                    <span className="text-slate-500">
                      {Math.round((s.duration_seconds || 60) / 60)} min
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-3 text-[11px] text-slate-500">
              Note: Relaxation exercises support daily stress management and do not cure or diagnose medical conditions.
            </p>
          </div>
        </div>
      </div>

      {/* Guided Video & Yoga Library */}
      <section aria-labelledby="guided-videos-heading" className="space-y-5 pt-4">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-pastelgreen-100 px-3 py-1 text-xs font-semibold text-pastelgreen-700">
              <Video className="h-3.5 w-3.5" />
              <span>{t.exercises.videoBadge}</span>
            </div>
            <h2 id="guided-videos-heading" className="mt-2 text-2xl font-bold text-slate-900">
              {t.exercises.videoTitle}
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">
              {t.exercises.videoSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["All", "Breathing", "Gentle Yoga"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setVideoCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  videoCategory === cat
                    ? "bg-lavender-600 text-white"
                    : "bg-white text-slate-600 hover:bg-lavender-100"
                }`}
              >
                {cat === "All"
                  ? isKn
                    ? "ಎಲ್ಲಾ"
                    : "All"
                  : cat === "Breathing"
                  ? isKn
                    ? "ಉಸಿರಾಟ"
                    : "Breathing"
                  : isKn
                  ? "ಸರಳ ಯೋಗ"
                  : "Gentle Yoga"}
              </button>
            ))}
          </div>
        </div>

        {/* Embedded Privacy-Enhanced Video Player */}
        {activeVideo && (
          <div className="glass-card overflow-hidden border-lavender-200 p-5 sm:p-6">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <span className="rounded-full bg-lavender-100 px-2.5 py-0.5 text-[11px] font-semibold text-lavender-700">
                  {activeVideo.channel} • {activeVideo.duration}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                  {isKn ? activeVideo.titleKn : activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-video w-full overflow-hidden rounded-2xl bg-slate-900">
              <iframe
                key={activeVideo.videoId}
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>{t.exercises.videoComfortNote}</span>
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.videoId}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-calmblue-700 hover:underline"
              >
                {t.exercises.watchOnYoutube}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDED_VIDEOS.filter(
            (v) => videoCategory === "All" || v.category === videoCategory
          ).map((vid) => {
            const isSelected = activeVideo?.id === vid.id;
            return (
              <article
                key={vid.id}
                className={`glass-card flex flex-col justify-between p-5 ${
                  isSelected ? "border-lavender-400 ring-2 ring-lavender-200" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-calmblue-50 px-2.5 py-0.5 text-[11px] font-semibold text-calmblue-700">
                      {vid.category}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500">{vid.duration}</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900">
                    {isKn ? vid.titleKn : vid.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-lavender-700">{vid.channel}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{vid.description}</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => setActiveVideo(isSelected ? null : vid)}
                    className="btn-primary py-2 text-xs"
                  >
                    <Play className="h-3.5 w-3.5" />
                    {isSelected ? t.exercises.hideVideo : t.exercises.watchVideo}
                  </button>
                  <a
                    href={`https://www.youtube.com/watch?v=${vid.videoId}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                  >
                    YouTube
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
