/**
 * Rule-based (non-AI, non-diagnostic) Daily Self-Check questions and scoring engine.
 * Each option carries 0 to 3 strain points:
 *   0 = Steady / Calm
 *   1 = Mild / Occasional
 *   2 = Noticeable / Frequent
 *   3 = Heavy / Almost Every Day
 */

export const SELF_CHECK_QUESTIONS = [
  {
    id: "mood_overall",
    step: 1,
    dimension: "mood",
    question: "In the past two weeks, how have you felt on most days?",
    questionKn: "ಕಳೆದ ಎರಡು ವಾರಗಳಲ್ಲಿ, ಹೆಚ್ಚಿನ ದಿನಗಳಲ್ಲಿ ನಿಮಗೆ ಹೇಗೆ ಅನಿಸಿದೆ?",
    options: [
      { label: "Calm and mostly happy", labelKn: "ಶಾಂತ ಮತ್ತು ಬಹುತೇಕ ಸಂತೋಷವಾಗಿ", score: 0 },
      { label: "Mostly okay, with a few stressful days", labelKn: "ಸಾಮಾನ್ಯವಾಗಿ ಸರಿ, ಕೆಲವು ದಿನ ಒತ್ತಡ", score: 1 },
      { label: "Tired, stressed, or worried most days", labelKn: "ಹೆಚ್ಚಿನ ದಿನ ಆಯಾಸ, ಒತ್ತಡ ಅಥವಾ ಚಿಂತೆ", score: 2 },
      { label: "Sad, empty, or overwhelmed almost every day", labelKn: "ಪ್ರತಿದಿನವೂ ದುಃಖ ಅಥವಾ ಅತಿಯಾದ ಭಾರ", score: 3 },
    ],
  },
  {
    id: "sleep_quality",
    step: 1,
    dimension: "sleep",
    question: "How well have you been sleeping at night?",
    questionKn: "ರಾತ್ರಿ ನಿಮಗೆ ನಿದ್ರೆ ಹೇಗೆ ಬರುತ್ತಿದೆ?",
    options: [
      { label: "I sleep easily and wake up fresh", labelKn: "ಸುಲಭವಾಗಿ ನಿದ್ರೆ ಬರುತ್ತದೆ ಮತ್ತು ಚೈತನ್ಯದಿಂದ ಏಳುತ್ತೇನೆ", score: 0 },
      { label: "Takes a little time to fall asleep", labelKn: "ನಿದ್ರೆ ಬರಲು ಸ್ವಲ್ಪ ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ", score: 1 },
      { label: "My mind keeps thinking and delays sleep", labelKn: "ಮನಸ್ಸು ಯೋಚಿಸುತ್ತಲೇ ಇದ್ದು ನಿದ್ರೆ ತಡವಾಗುತ್ತದೆ", score: 2 },
      { label: "I rarely feel rested even after sleeping", labelKn: "ನಿದ್ರೆ ಮಾಡಿದರೂ ವಿಶ್ರಾಂತಿ ಅನಿಸುವುದೇ ಇಲ್ಲ", score: 3 },
    ],
  },
  {
    id: "energy_drain",
    step: 1,
    dimension: "mood",
    question: "How often do you suddenly feel drained of energy?",
    questionKn: "ಯಾವುದೇ ದೊಡ್ಡ ಕಾರಣವಿಲ್ಲದೆ ನಿಮಗೆ ಶಕ್ತಿ ಕಡಿಮೆಯಾದಂತೆ ಎಷ್ಟು ಬಾರಿ ಅನಿಸುತ್ತದೆ?",
    options: [
      { label: "Almost never", labelKn: "ಬಹುತೇಕ ಇಲ್ಲ", score: 0 },
      { label: "Once in a while", labelKn: "ಅಪರೂಪಕ್ಕೆ ಒಮ್ಮೆ", score: 1 },
      { label: "A few times a week", labelKn: "ವಾರದಲ್ಲಿ ಕೆಲವು ಬಾರಿ", score: 2 },
      { label: "Almost every day", labelKn: "ಬಹುತೇಕ ಪ್ರತಿದಿನ", score: 3 },
    ],
  },
  {
    id: "overthinking",
    step: 1,
    dimension: "sleep",
    question: "How often does your mind replay past mistakes or worry about 'what ifs'?",
    questionKn: "ನಿಮ್ಮ ಮನಸ್ಸು ಹಳೆಯ ತಪ್ಪುಗಳನ್ನು ಅಥವಾ ಭವಿಷ್ಯದ ಚಿಂತೆಗಳನ್ನು ಎಷ್ಟು ಬಾರಿ ಮತ್ತೆ ಮತ್ತೆ ಯೋಚಿಸುತ್ತದೆ?",
    options: [
      { label: "Rarely", labelKn: "ಅಪರೂಪ", score: 0 },
      { label: "Only when something big happens", labelKn: "ದೊಡ್ಡ ವಿಷಯ ನಡೆದಾಗ ಮಾತ್ರ", score: 1 },
      { label: "A few times a week", labelKn: "ವಾರದಲ್ಲಿ ಕೆಲವು ಬಾರಿ", score: 2 },
      { label: "Almost every day or night", labelKn: "ಪ್ರತಿದಿನ ಅಥವಾ ಪ್ರತಿ ರಾತ್ರಿ", score: 3 },
    ],
  },
  {
    id: "focus",
    step: 2,
    dimension: "stress",
    question: "How easy is it for you to focus on studying, work, or daily tasks lately?",
    questionKn: "ಇತ್ತೀಚೆಗೆ ಓದು, ಕೆಲಸ ಅಥವಾ ದಿನನಿತ್ಯದ ಕಾರ್ಯಗಳ ಮೇಲೆ ಗಮನ ಹರಿಸುವುದು ಎಷ್ಟು ಸುಲಭವಾಗಿದೆ?",
    options: [
      { label: "Easy — I stay focused", labelKn: "ಸುಲಭ — ಗಮನ ಹರಿಸಬಲ್ಲೆ", score: 0 },
      { label: "My mind wanders sometimes", labelKn: "ಕೆಲವೊಮ್ಮೆ ಮನಸ್ಸು ಅತ್ತಿತ್ತ ಹರಿಯುತ್ತದೆ", score: 1 },
      { label: "Hard — I get distracted or tired quickly", labelKn: "ಕಷ್ಟ — ಬೇಗನೆ ಆಯಾಸ ಮತ್ತು ಗೊಂದಲವಾಗುತ್ತದೆ", score: 2 },
      { label: "Very hard — even small tasks feel exhausting", labelKn: "ತುಂಬಾ ಕಷ್ಟ — ಸಣ್ಣ ಕೆಲಸವೂ ಭಾರ ಎನಿಸುತ್ತದೆ", score: 3 },
    ],
  },
  {
    id: "irritability",
    step: 2,
    dimension: "stress",
    question: "How often do small things make you feel irritated or tense?",
    questionKn: "ಸಣ್ಣ ವಿಷಯಗಳಿಗೂ ನಿಮಗೆ ಕಿರಿಕಿರಿ ಅಥವಾ ಕೋಪ ಎಷ್ಟು ಬಾರಿ ಬರುತ್ತದೆ?",
    options: [
      { label: "Almost never", labelKn: "ಬಹುತೇಕ ಇಲ್ಲ", score: 0 },
      { label: "Rarely", labelKn: "ಅಪರೂಪ", score: 1 },
      { label: "Sometimes", labelKn: "ಕೆಲವೊಮ್ಮೆ", score: 2 },
      { label: "Very often", labelKn: "ತುಂಬಾ ಬಾರಿ", score: 3 },
    ],
  },
  {
    id: "daily_pressure",
    step: 2,
    dimension: "stress",
    question: "How heavy does school, exam, job, or family pressure feel right now?",
    questionKn: "ಈಗ ಓದು, ಪರೀಕ್ಷೆ, ಕೆಲಸ ಅಥವಾ ಕುಟುಂಬದ ಒತ್ತಡ ನಿಮಗೆ ಎಷ್ಟು ಭಾರ ಎನಿಸುತ್ತಿದೆ?",
    options: [
      { label: "Very manageable", labelKn: "ಸುಲಭವಾಗಿ ನಿಭಾಯಿಸಬಲ್ಲೆ", score: 0 },
      { label: "Slightly busy, but under control", labelKn: "ಸ್ವಲ್ಪ ಒತ್ತಡವಿದ್ದರೂ ನಿಯಂತ್ರಣದಲ್ಲಿದೆ", score: 1 },
      { label: "Quite stressful most days", labelKn: "ಹೆಚ್ಚಿನ ದಿನಗಳಲ್ಲಿ ಸಾಕಷ್ಟು ಒತ್ತಡವಿದೆ", score: 2 },
      { label: "Feels too heavy to carry alone", labelKn: "ಒಬ್ಬರೇ ನಿಭಾಯಿಸಲು ತುಂಬಾ ಭಾರವಾಗಿದೆ", score: 3 },
    ],
  },
  {
    id: "screen_fatigue",
    step: 2,
    dimension: "sleep",
    question: "How do you usually feel after scrolling on your phone for 30+ minutes?",
    questionKn: "30+ ನಿಮಿಷ ಫೋನ್ ನೋಡಿದ ನಂತರ ನಿಮಗೆ ಸಾಮಾನ್ಯವಾಗಿ ಹೇಗೆ ಅನಿಸುತ್ತದೆ?",
    options: [
      { label: "Relaxed or unaffected", labelKn: "ಶಾಂತ ಅಥವಾ ಸಾಮಾನ್ಯ", score: 0 },
      { label: "Neutral — no big change", labelKn: "ಯಾವುದೇ ದೊಡ್ಡ ಬದಲಾವಣೆ ಇಲ್ಲ", score: 1 },
      { label: "A bit restless or comparing myself", labelKn: "ಸ್ವಲ್ಪ ಅಶಾಂತಿ ಅಥವಾ ಹೋಲಿಕೆ ಭಾವನೆ", score: 2 },
      { label: "Much more anxious, tired, or low", labelKn: "ಹೆಚ್ಚು ಆತಂಕ, ಆಯಾಸ ಅಥವಾ ಬೇಸರ", score: 3 },
    ],
  },
  {
    id: "loneliness",
    step: 3,
    dimension: "connection",
    question: "Do you feel lonely or misunderstood, even when people are around you?",
    questionKn: "ಜನರು ಸುತ್ತಲಿದ್ದರೂ ನಿಮಗೆ ಒಂಟಿತನ ಅಥವಾ ಯಾರೂ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತಿಲ್ಲ ಎಂದು ಅನಿಸುತ್ತದೆಯೇ?",
    options: [
      { label: "No, I feel well supported", labelKn: "ಇಲ್ಲ, ನನಗೆ ಉತ್ತಮ ಬೆಂಬಲವಿದೆ", score: 0 },
      { label: "Rarely", labelKn: "ಅಪರೂಪ", score: 1 },
      { label: "Yes, sometimes", labelKn: "ಹೌದು, ಕೆಲವೊಮ್ಮೆ", score: 2 },
      { label: "Yes, very often", labelKn: "ಹೌದು, ತುಂಬಾ ಬಾರಿ", score: 3 },
    ],
  },
  {
    id: "self_confidence",
    step: 3,
    dimension: "connection",
    question: "How often do you doubt yourself or feel like you are 'not good enough'?",
    questionKn: "ನಿಮ್ಮ ಬಗ್ಗೆಯೇ ಅನುಮಾನ ಅಥವಾ 'ನಾನು ಸಾಲದು' ಎಂಬ ಭಾವನೆ ಎಷ್ಟು ಬಾರಿ ಬರುತ್ತದೆ?",
    options: [
      { label: "Rarely — I trust myself", labelKn: "ಅಪರೂಪ — ನನ್ನ ಮೇಲೆ ನಂಬಿಕೆ ಇದೆ", score: 0 },
      { label: "Sometimes after a setback", labelKn: "ಹಿನ್ನಡೆಯಾದಾಗ ಕೆಲವೊಮ್ಮೆ", score: 1 },
      { label: "Often during daily tasks", labelKn: "ದಿನನಿತ್ಯದ ಕೆಲಸಗಳಲ್ಲಿ ಆಗಾಗ", score: 2 },
      { label: "Almost every day", labelKn: "ಬಹುತೇಕ ಪ್ರತಿದಿನ", score: 3 },
    ],
  },
  {
    id: "masking_feelings",
    step: 3,
    dimension: "connection",
    question: "How often do you say 'I am fine' even when you are hurting or stressed inside?",
    questionKn: "ಒಳಗೆ ನೋವು ಅಥವಾ ಒತ್ತಡವಿದ್ದರೂ 'ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ' ಎಂದು ಎಷ್ಟು ಬಾರಿ ಹೇಳುತ್ತೀರಿ?",
    options: [
      { label: "Rarely — I share honestly", labelKn: "ಅಪರೂಪ — ನಾನು ಮುಕ್ತವಾಗಿ ಹಂಚಿಕೊಳ್ಳುತ್ತೇನೆ", score: 0 },
      { label: "Sometimes", labelKn: "ಕೆಲವೊಮ್ಮೆ", score: 1 },
      { label: "Often", labelKn: "ಆಗಾಗ", score: 2 },
      { label: "Almost always", labelKn: "ಬಹುತೇಕ ಯಾವಾಗಲೂ", score: 3 },
    ],
  },
  {
    id: "coping_comfort",
    step: 3,
    dimension: "mood",
    question: "When having a hard week, how comfortable are you reaching out for support?",
    questionKn: "ಕಷ್ಟದ ವಾರದಲ್ಲಿ ಸಹಾಯ ಅಥವಾ ಮಾತುಕತೆಗಾಗಿ ಯಾರನ್ನಾದರೂ ಸಂಪರ್ಕಿಸಲು ನಿಮಗೆ ಎಷ್ಟು ಸುಲಭ?",
    options: [
      { label: "Comfortable talking to someone I trust", labelKn: "ನಂಬಿಕೆಯ ವ್ಯಕ್ತಿಯೊಂದಿಗೆ ಮಾತನಾಡುವುದು ಸುಲಭ", score: 0 },
      { label: "Only if someone checks on me gently first", labelKn: "ಯಾರಾದರೂ ಪ್ರೀತಿಯಿಂದ ಕೇಳಿದರೆ ಮಾತ್ರ", score: 1 },
      { label: "Hard — I worry about being judged", labelKn: "ಕಷ್ಟ — ಜನ ಏನು ಅಂದುಕೊಳ್ಳುತ್ತಾರೋ ಎಂಬ ಭಯ", score: 2 },
      { label: "Very hard — I keep everything inside", labelKn: "ತುಂಬಾ ಕಷ್ಟ — ಎಲ್ಲವನ್ನೂ ಒಳಗೆ ಇಟ್ಟುಕೊಳ್ಳುತ್ತೇನೆ", score: 3 },
    ],
  },
];

/**
 * Pure deterministic rule-based evaluator (0 AI).
 * Max total score = 36 (12 questions * 3).
 */
export function evaluateSelfCheck(answers) {
  let totalScore = 0;
  const subScores = {
    mood: 0,      // max 9 (3 questions)
    sleep: 0,     // max 9 (3 questions)
    stress: 0,    // max 9 (3 questions)
    connection: 0 // max 9 (3 questions)
  };

  for (const q of SELF_CHECK_QUESTIONS) {
    const val = Number(answers[q.id] ?? 0);
    totalScore += val;
    subScores[q.dimension] += val;
  }

  let tier;
  if (totalScore <= 9) {
    tier = {
      id: "balanced",
      badge: "Steady & Balanced",
      badgeKn: "ಸಮತೋಲಿತ ಮತ್ತು ಶಾಂತ",
      colorClass: "bg-pastelgreen-100 text-pastelgreen-700 border-pastelgreen-200",
      title: "You seem fairly steady right now",
      titleKn: "ನೀವು ಈಗ ಸಮತೋಲಿತ ಸ್ಥಿತಿಯಲ್ಲಿದ್ದೀರಿ",
      summary:
        "Your answers show a healthy emotional balance overall. Keeping small daily habits—like brief walks, music, or mood journaling—can help maintain this steadiness.",
      summaryKn:
        "ನಿಮ್ಮ ಉತ್ತರಗಳು ಉತ್ತಮ ಭಾವನಾತ್ಮಕ ಸಮತೋಲನವನ್ನು ತೋರಿಸುತ್ತವೆ. ಸಣ್ಣ ದೈನಂದಿನ ಅಭ್ಯಾಸಗಳು ಈ ಶಾಂತಿಯನ್ನು ಕಾಪಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತವೆ.",
      showUrgentSupport: false,
    };
  } else if (totalScore <= 18) {
    tier = {
      id: "mild",
      badge: "Mild Everyday Stress",
      badgeKn: "ಸೌಮ್ಯ ದೈನಂದಿನ ಒತ್ತಡ",
      colorClass: "bg-calmblue-100 text-calmblue-700 border-calmblue-200",
      title: "You may be carrying everyday stress",
      titleKn: "ನೀವು ದೈನಂದಿನ ಒತ್ತಡವನ್ನು ಹೊತ್ತಿರಬಹುದು",
      summary:
        "A few areas—like focus, sleep, or overthinking—feel stretched lately. Taking 5-minute breathing breaks, calming soundscapes, and writing out your thoughts can ease the mental load.",
      summaryKn:
        "ಗಮನ, ನಿದ್ರೆ ಅಥವಾ ಆಲೋಚನೆಗಳಲ್ಲಿ ಸ್ವಲ್ಪ ಒತ್ತಡ ಕಾಣುತ್ತಿದೆ. 5 ನಿಮಿಷದ ಉಸಿರಾಟದ ವಿರಾಮ ಮತ್ತು ಶಾಂತ ಸಂಗೀತ ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಹುದು.",
      showUrgentSupport: false,
    };
  } else if (totalScore <= 26) {
    tier = {
      id: "elevated",
      badge: "Elevated Stress & Fatigue",
      badgeKn: "ಹೆಚ್ಚಿದ ಒತ್ತಡ ಮತ್ತು ಆಯಾಸ",
      colorClass: "bg-lavender-100 text-lavender-700 border-lavender-200",
      title: "You have been carrying a heavy load lately",
      titleKn: "ಇತ್ತೀಚೆಗೆ ನೀವು ಹೆಚ್ಚಿನ ಮಾನಸಿಕ ಭಾರ ಹೊತ್ತಿದ್ದೀರಿ",
      summary:
        "Several signs point to high mental fatigue, worry, or loneliness. Please slow down gently—try our guided relaxation tools, explore coping guides, and consider sharing how you feel with a trusted person or counsellor.",
      summaryKn:
        "ಮಾನಸಿಕ ಆಯಾಸ, ಚಿಂತೆ ಅಥವಾ ಒಂಟಿತನ ಹೆಚ್ಚಾಗಿರುವುದು ಕಂಡುಬರುತ್ತಿದೆ. ದಯವಿಟ್ಟು ವಿಶ್ರಾಂತಿ ವ್ಯಾಯಾಮಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ ಮತ್ತು ನಂಬಿಕೆಯ ವ್ಯಕ್ತಿ ಅಥವಾ ಸಲಹೆಗಾರರೊಂದಿಗೆ ಮಾತನಾಡಿ.",
      showUrgentSupport: false,
    };
  } else {
    tier = {
      id: "support",
      badge: "Needs Extra Care & Support",
      badgeKn: "ಹೆಚ್ಚಿನ ಆರೈಕೆ ಮತ್ತು ಬೆಂಬಲ ಅಗತ್ಯ",
      colorClass: "bg-rose-100 text-rose-800 border-rose-200",
      title: "You don't have to carry this alone",
      titleKn: "ಈ ಭಾರವನ್ನು ನೀವು ಒಬ್ಬರೇ ಹೊರಬೇಕಾಗಿಲ್ಲ",
      summary:
        "Your responses show you may be going through a very draining or overwhelming time. Calming tools can offer a gentle pause, and talking with a trained human counsellor (such as Tele-MANAS 14416) can provide real support.",
      summaryKn:
        "ನೀವು ತುಂಬಾ ಕಷ್ಟಕರ ಮತ್ತು ಆಯಾಸಕರ ಸಮಯವನ್ನು ಎದುರಿಸುತ್ತಿದ್ದೀರಿ ಎಂದು ತೋರುತ್ತದೆ. ದಯವಿಟ್ಟು ಟೆಲಿ-ಮನಸ್ (14416) ನಂತಹ ತರಬೇತಿ ಪಡೆದ ಸಲಹೆಗಾರರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      showUrgentSupport: true,
    };
  }

  // Rule-based tailored MINDCARE recommendations based on highest sub-scores
  const recommendations = [];

  if (subScores.sleep >= 4) {
    recommendations.push({
      key: "sleep-audio",
      category: "Music & Sleep",
      categoryKn: "ಸಂಗೀತ ಮತ್ತು ನಿದ್ರೆ",
      title: "Listen to Rain, Ocean Waves, or Sleep Music",
      titleKn: "ಮಳೆ, ಸಮುದ್ರದ ಅಲೆಗಳು ಅಥವಾ ನಿದ್ರೆಯ ಸಂಗೀತ ಕೇಳಿ",
      reason: "Triggered because your sleep or late-night overthinking score was elevated.",
      reasonKn: "ನಿಮ್ಮ ನಿದ್ರೆ ಅಥವಾ ರಾತ್ರಿಯ ಅತಿಯಾದ ಆಲೋಚನೆಯ ಅಂಕ ಹೆಚ್ಚಿದ್ದರಿಂದ ಸೂಚಿಸಲಾಗಿದೆ.",
      to: "/music",
      cta: "Open Music Studio",
      ctaKn: "ಸಂಗೀತ ತೆರೆಯಿರಿ",
      accent: "from-calmblue-50 to-lavender-50 border-calmblue-200",
    });
  }

  if (subScores.stress >= 4 || totalScore >= 10) {
    recommendations.push({
      key: "breathing-exercise",
      category: "Guided Exercise",
      categoryKn: "ಮಾರ್ಗದರ್ಶಿತ ವ್ಯಾಯಾಮ",
      title: "Try 4-7-8 Breathing or a 5-Minute Relaxation Reset",
      titleKn: "4-7-8 ಉಸಿರಾಟ ಅಥವಾ 5-ನಿಮಿಷದ ವಿಶ್ರಾಂತಿ ಅಭ್ಯಾಸ ಮಾಡಿ",
      reason: "Triggered because daily pressure, focus strain, or tension showed up in your check-in.",
      reasonKn: "ದೈನಂದಿನ ಒತ್ತಡ ಅಥವಾ ಗಮನದ ಆಯಾಸ ಕಂಡುಬಂದಿದ್ದರಿಂದ ಸೂಚಿಸಲಾಗಿದೆ.",
      to: "/exercises",
      cta: "Start Exercise",
      ctaKn: "ವ್ಯಾಯಾಮ ಪ್ರಾರಂಭಿಸಿ",
      accent: "from-lavender-50 to-pastelgreen-50 border-lavender-200",
    });
  }

  if (subScores.sleep >= 4 || subScores.stress >= 4) {
    recommendations.push({
      key: "awareness-guide",
      category: "Awareness Reading",
      categoryKn: "ಅರಿವಿನ ಓದು",
      title: "Read Guides on Overthinking, Anxiety & Academic Pressure",
      titleKn: "ಅತಿಯಾದ ಆಲೋಚನೆ, ಆತಂಕ ಮತ್ತು ಒತ್ತಡದ ಮಾರ್ಗದರ್ಶಿ ಓದಿ",
      reason: "Practical non-judgmental steps to understand triggers and calm racing thoughts.",
      reasonKn: "ಮನಸ್ಸಿನ ಆತಂಕವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸರಳ ಮತ್ತು ಉಪಯುಕ್ತ ವಿಧಾನಗಳು.",
      to: "/awareness",
      cta: "Read Guides",
      ctaKn: "ಮಾರ್ಗದರ್ಶಿ ಓದಿ",
      accent: "from-pastelgreen-50 to-calmblue-50 border-pastelgreen-200",
    });
  }

  if (subScores.connection >= 4 || subScores.mood >= 4) {
    recommendations.push({
      key: "mood-journal",
      category: "Private Reflection",
      categoryKn: "ಖಾಸಗಿ ದಿನಚರಿ",
      title: "Write Privately in Your Mood Tracker & Read Affirmations",
      titleKn: "ನಿಮ್ಮ ಮನಸ್ಥಿತಿ ದಿನಚರಿಯಲ್ಲಿ ಖಾಸಗಿಯಾಗಿ ಬರೆಯಿರಿ",
      reason: "Triggered because putting heavy feelings into private words can bring clarity and relief.",
      reasonKn: "ಭಾವನೆಗಳನ್ನು ಖಾಸಗಿಯಾಗಿ ಬರೆಯುವುದರಿಂದ ಮನಸ್ಸಿಗೆ ಹಗುರ ಅನಿಸಬಹುದು.",
      to: "/mood-tracker",
      cta: "Open Mood Journal",
      ctaKn: "ದಿನಚರಿ ತೆರೆಯಿರಿ",
      accent: "from-lavender-50 to-white border-lavender-200",
    });
  }

  if (totalScore >= 19 || subScores.connection >= 6) {
    recommendations.push({
      key: "helpline-directory",
      category: "Human Support",
      categoryKn: "ಮಾನವ ಬೆಂಬಲ",
      title: "Connect with Verified Counsellors (Tele-MANAS 14416 / iCALL)",
      titleKn: "ಪರಿಶೀಲಿಸಿದ ಸಲಹೆಗಾರರನ್ನು ಸಂಪರ್ಕಿಸಿ (ಟೆಲಿ-ಮನಸ್ 14416)",
      reason: "Free, confidential support from trained human listeners whenever carrying things alone feels heavy.",
      reasonKn: "ಉಚಿತ ಮತ್ತು ಗೌಪ್ಯ ಮಾನಸಿಕ ಬೆಂಬಲಕ್ಕಾಗಿ ಅಧಿಕೃತ ಸಹಾಯವಾಣಿಗಳು ಲಭ್ಯವಿವೆ.",
      to: "/helplines",
      cta: "View Helplines",
      ctaKn: "ಸಹಾಯವಾಣಿ ನೋಡಿ",
      accent: "from-rose-50 to-lavender-50 border-rose-200",
    });
  }

  // Ensure balanced users still get 3 uplifting starter suggestions
  if (recommendations.length === 0) {
    recommendations.push(
      {
        key: "maintain-exercise",
        category: "Daily Habit",
        categoryKn: "ದೈನಂದಿನ ಅಭ್ಯಾಸ",
        title: "Keep Your Calm Routine with 5-Minute Mindfulness",
        titleKn: "5-ನಿಮಿಷದ ಮೈಂಡ್‌ಫುಲ್‌ನೆಸ್ ಅಭ್ಯಾಸ ಮುಂದುವರಿಸಿ",
        reason: "Short mindful pauses help keep your everyday emotional balance strong.",
        reasonKn: "ಸಣ್ಣ ಶಾಂತ ವಿರಾಮಗಳು ಮಾನಸಿಕ ಸಮತೋಲನವನ್ನು ಕಾಪಾಡುತ್ತವೆ.",
        to: "/exercises",
        cta: "Open Exercises",
        ctaKn: "ವ್ಯಾಯಾಮ ತೆರೆಯಿರಿ",
        accent: "from-lavender-50 to-calmblue-50 border-lavender-200",
      },
      {
        key: "maintain-music",
        category: "Relaxation Audio",
        categoryKn: "ವಿಶ್ರಾಂತಿ ಸಂಗೀತ",
        title: "Unwind with Peaceful Piano or Nature Sounds",
        titleKn: "ಶಾಂತ ಪಿಯಾನೋ ಅಥವಾ ಪ್ರಕೃತಿ ಧ್ವನಿಗಳನ್ನು ಆಲಿಸಿ",
        reason: "Great background soundscapes for studying, resting, or winding down before sleep.",
        reasonKn: "ಓದು, ವಿಶ್ರಾಂತಿ ಅಥವಾ ನಿದ್ರೆಯ ಮುನ್ನ ಕೇಳಲು ಉತ್ತಮ ಸಂಗೀತ.",
        to: "/music",
        cta: "Listen Now",
        ctaKn: "ಈಗಲೇ ಕೇಳಿ",
        accent: "from-calmblue-50 to-pastelgreen-50 border-calmblue-200",
      },
      {
        key: "maintain-journal",
        category: "Mood Journal",
        categoryKn: "ಮನಸ್ಥಿತಿ ದಿನಚರಿ",
        title: "Log Today's Positive Check-In in Your Mood Tracker",
        titleKn: "ಇಂದಿನ ಸಕಾರಾತ್ಮಕ ಮನಸ್ಥಿತಿಯನ್ನು ದಾಖಲಿಸಿ",
        reason: "Tracking good days helps you notice what habits support your well-being most.",
        reasonKn: "ಉತ್ತಮ ದಿನಗಳನ್ನು ದಾಖಲಿಸುವುದರಿಂದ ನಿಮಗೆ ಯಾವ ಅಭ್ಯಾಸ ಸಹಾಯ ಮಾಡುತ್ತದೆ ಎಂದು ತಿಳಿಯುತ್ತದೆ.",
        to: "/mood-tracker",
        cta: "Log Mood",
        ctaKn: "ಮನಸ್ಥಿತಿ ದಾಖಲಿಸಿ",
        accent: "from-pastelgreen-50 to-white border-pastelgreen-200",
      }
    );
  }

  return {
    totalScore,
    maxScore: SELF_CHECK_QUESTIONS.length * 3,
    subScores,
    tier,
    recommendations,
  };
}
