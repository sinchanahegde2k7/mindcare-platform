import { createContext, useContext, useState } from "react";

const LanguageContext = createContext(null);

export const TRANSLATIONS = {
  en: {
    brandSubtitle: "Emotional Well-being Platform",
    nav: {
      home: "Home",
      exercises: "Exercises",
      helplines: "Helplines",
      awareness: "Awareness",
      music: "Music",
      mood: "Mood Tracker",
      selfCheck: "Self-Check",
      crisisHelp: "Crisis Help: 14416",
      signIn: "Sign In",
      dashboard: "Dashboard",
      admin: "Admin",
      logout: "Log Out",
    },
    emergency: {
      badge: "Immediate Emergency & Crisis Support (India)",
      title: "If you or someone you know is in immediate danger or thinking of self-harm",
      desc: "Please reach out immediately to emergency services or trained human counsellors. MINDCARE does not use automated AI for crisis intervention and never replaces medical care.",
      telemanas: "Tele-MANAS: 14416",
      emergency112: "Emergency: 112",
      allHelplines: "All Verified Helplines",
    },
    home: {
      pill: "MINDCARE • Mental Health Awareness & Support",
      titleLine1: "Your Mind Matters.",
      titleLine2: "Your Feelings Matter.",
      intro:
        "Welcome to a calm, judgment-free space built to help you understand emotional well-being, practice everyday stress-relief exercises, listen to soothing soundscapes, reflect privately on your mood, and connect with verified Indian support helplines.",
      ctaExercises: "Start Breathing Exercise",
      ctaHelplines: "Find Verified Helplines",
      ctaSelfCheck: "Take 2-Min Self-Check",
      checkInTitle: "Gentle Daily Check-In",
      checkInSub: "Accessible, private & non-diagnostic",
      stat1Title: "8 Guided Exercises",
      stat1Sub: "Breathing, sleep & 5-min resets",
      stat2Title: "14+ Verified Lines",
      stat2Sub: "Official Indian helplines",
      stat3Title: "11 Topic Guides",
      stat3Sub: "Simple, practical coping steps",
      stat4Title: "Private Journal",
      stat4Sub: "Weekly & monthly mood charts",
      openAccessNote: "Emergency contacts & awareness guides require no account.",
      pillarsHeading: "Explore MINDCARE Support Pillars",
      pillarsSub: "Choose any pillar below to open its interactive space.",
      openAction: "Explore",
      cards: [
        {
          title: "Mental Wellness Exercises",
          desc: "Interactive breathing circles, 4-7-8 technique, guided meditation, muscle relaxation, and 5-minute calming resets.",
          badge: "Guided & Interactive",
        },
        {
          title: "Mental Health Helpline Directory",
          desc: "Searchable directory of verified Indian support numbers including Tele-MANAS (14416), Emergency (112), Student, Women & Child lines.",
          badge: "Verified Sources",
        },
        {
          title: "Mental Health Awareness",
          desc: "Clear, compassionate guides on stress, anxiety, depression, overthinking, academic pressure, bullying, and seeking help.",
          badge: "11 Core Topics",
        },
        {
          title: "Music for Mental Wellness",
          desc: "Curated soothing piano, rain, ocean waves, nature, meditation, and sleep soundscapes with sleep timer and favourites.",
          badge: "8 Soundscapes",
        },
        {
          title: "Daily Mood Tracker and Journal",
          desc: "Track daily moods privately, write personal reflections, receive positive affirmations, and view weekly and monthly charts.",
          badge: "Private & Visual",
        },
      ],
    },
    exercises: {
      badge: "Interactive Relaxation Studio",
      title: "Mental Wellness Exercises",
      subtitle:
        "Choose a breathing, mindfulness, or sleep relaxation session. Follow the visual circle, step-by-step guidance, and optional calming audio.",
      sessionsCompleted: "Sessions Completed",
      mindfulMinutes: "Mindful Minutes",
      ready: "Ready",
      pressStart: "Press Start",
      start: "Start",
      resume: "Resume",
      pause: "Pause",
      reset: "Reset",
      soundOn: "Sound On",
      soundOff: "Relaxation Sound",
      phaseChime: "Phase Chime",
      stepsTitle: "Step-by-Step Guidance",
      recentTitle: "Recent Completed Sessions",
      markComplete: "Mark Session Complete",
      videoBadge: "Curated Public & Official Video Guides",
      videoTitle: "Guided Breathing & Gentle Yoga Videos",
      videoSubtitle:
        "Prefer following along with a real instructor? Watch short, beginner-friendly breathing and yoga sessions right inside MINDCARE.",
      videoComfortNote: "Move gently within your comfort zone and stop immediately if you feel dizzy or strained.",
      watchOnYoutube: "Watch on YouTube",
      watchVideo: "Watch Video Guide",
      hideVideo: "Hide Video",
      phaseMap: {
        "Inhale Slowly": "Inhale Slowly",
        "Hold Softly": "Hold Softly",
        "Exhale Smoothly": "Exhale Smoothly",
        Inhale: "Inhale",
        "Hold Breath": "Hold Breath",
        "Exhale Gently": "Exhale Gently",
        "Breathe In Calm": "Breathe In Calm",
        "Release & Observe": "Release & Observe",
        Hold: "Hold",
        Exhale: "Exhale",
        Rest: "Rest",
        "Gently Tense": "Gently Tense",
        "Release & Melt": "Release & Melt",
        "Notice Around You": "Notice Around You",
        "Settle Into Now": "Settle Into Now",
        "Soft Inhale": "Soft Inhale",
        "Long Exhale": "Long Exhale",
        "Inhale Refresh": "Inhale Refresh",
        "Exhale Fatigue": "Exhale Fatigue",
      },
    },
    helplines: {
      badge: "Verified Indian Support Directory • Publicly Accessible",
      title: "Mental Health Helpline Directory",
      subtitle:
        "Every listing shows its verified official source and last verification date. No account is needed to search or call any helpline.",
      searchPlaceholder: "Search by helpline name, number, student, women, crisis...",
      allLocations: "All Locations (India)",
      allCategories: "All Support Categories",
      callPrefix: "Call",
      copy: "Copy",
      copied: "Copied",
      verified: "Verified",
      lastVerified: "Last verified",
      categories: {
        All: "All",
        "Mental Health": "Mental Health",
        Emergency: "Emergency",
        Ambulance: "Ambulance",
        "Student Support": "Student Support",
        "Women's Support": "Women's Support",
        "Child Support": "Child Support",
        "Suicide Prevention": "Suicide Prevention",
      },
    },
    awareness: {
      badge: "Educational Guides • Non-Diagnostic Information",
      title: "Mental Health Awareness Library",
      subtitle:
        "Simple, compassionate explanations covering everyday emotional challenges, common signs, practical coping strategies, and when to reach out for professional support.",
      disclaimerTitle: "Educational Notice:",
      disclaimerBody:
        "These articles are written for general awareness and understanding. They do not diagnose mental health conditions or replace individualized advice from a qualified doctor, clinical psychologist, or counsellor.",
      searchPlaceholder: "Search topics like anxiety, overthinking, bullying, academic pressure...",
      readFull: "Read Full Guide",
      doneReading: "Done Reading",
      simpleExplanation: "Simple Explanation",
      commonSigns: "Common Signs",
      copingStrategies: "Healthy Coping Strategies",
      whenToSeekHelp: "When to Seek Professional Help",
      usefulResources: "Useful Official Resources",
      topics: {},
    },
    music: {
      badge: "Royalty-Free Calming Soundscapes",
      title: "Music for Mental Wellness",
      subtitle:
        "Listen to gentle instrumental, piano, rain, ocean, and sleep audio loops designed to support relaxation and mindfulness.",
      play: "Play",
      pause: "Pause",
      playing: "Playing",
      sleepTimer: "Sleep Timer:",
      off: "Off",
      favouritesOnly: "Favourites Only",
      categories: {
        All: "All",
        "Peaceful Instrumental": "Peaceful Instrumental",
        "Relaxing Piano": "Relaxing Piano",
        "Nature Sounds": "Nature Sounds",
        "Rain Sounds": "Rain Sounds",
        "Ocean Waves": "Ocean Waves",
        "Meditation Music": "Meditation Music",
        "Sleep Music": "Sleep Music",
        "Stress-Relief Music": "Stress-Relief Music",
      },
    },
    mood: {
      badge: "Private & Encrypted-at-Rest Personal Journal",
      title: "Daily Mood Tracker & Journal",
      subtitle:
        "Check in with how you feel today, record private thoughts, and observe your weekly and monthly emotional patterns. Mood charts are reflective tools—never a diagnosis.",
      affirmationTitle: "Daily Positive Affirmation",
      howFeeling: "How are you feeling?",
      intensity: "Emotional Intensity",
      journalLabel: "Personal Thoughts (Private Journal)",
      journalPlaceholder: "Write freely about what is on your mind today...",
      reflectionLabel: "Personal Reflection (One small gentle step or gratitude)",
      reflectionPlaceholder: "e.g., Took a 10-minute walk or talked to a friend",
      saveBtn: "Save Private Check-In",
      savingBtn: "Saving Privately...",
      nonDiagnosticNote: "Mood logs are never used to diagnose medical conditions.",
      chartsTitle: "Mood Insights & Charts",
      chartsSub: "Visualized from your private entries (1 = Heavy/Low, 5 = Calm/Positive)",
      weekly: "Weekly",
      monthly: "Monthly",
      breakdown: "Breakdown",
      totalEntries: "Total Entries",
      topMood: "Top Mood",
      streak: "Check-In Streak",
      historyTitle: "Your Private Journal History",
      xDateLabel: "Date (MM-DD)",
      yScoreLabel: "Mood Score (1–5)",
      xMoodLabel: "Mood Category",
      yCountLabel: "Check-In Count",
      scaleLegend: "Scale: 1 = Heavy / Low • 3 = Steady • 5 = Calm / Positive",
      moodNames: {
        Happy: "Happy",
        Relaxed: "Relaxed",
        Motivated: "Motivated",
        Anxious: "Anxious",
        Stressed: "Stressed",
        Sad: "Sad",
        Lonely: "Lonely",
        Angry: "Angry",
      },
    },
    selfCheck: {
      badge: "Rule-Based Self-Analysis • Zero AI • Private",
      title: "2-Minute Emotional Well-Being Self-Check",
      subtitle:
        "Answer 12 simple everyday questions about your sleep, mood, focus, and stress. Based on your rule-based score, we suggest helpful exercises, music, or guides inside MINDCARE.",
      disclaimer:
        "Educational & Self-Reflection Only: This check-in uses simple transparent score rules—not AI and not a medical test. It does not diagnose any mental health condition.",
      suggestionsTitle: "Recommended Activities for You on MINDCARE",
      suggestionsSub: "Selected automatically from your check-in sub-scores using simple wellness rules.",
      retake: "Retake Self-Check",
      back: "Back",
      next: "Next Section",
      seeResults: "See My Suggestions",
      privacyNote: "Your answers stay private on your device and are never shared or used for diagnosis.",
    },
    footer: {
      tagline: "Your Mind Matters. Your Feelings Matter.",
      about:
        "A mental health awareness and emotional support platform offering calm mindfulness tools, verified Indian helplines, and private mood reflection.",
      explore: "Explore",
      careTitle: "Responsible Care & Privacy Notice",
      careDesc:
        "MINDCARE provides educational resources and self-care tools only. It does not diagnose mental health conditions, claim that music or exercises cure illnesses, or replace qualified medical professionals.",
      privacyLine: "Journal entries are strictly private to your authenticated account.",
    },
  },
  kn: {
    brandSubtitle: "ಮಾನಸಿಕ ಆರೋಗ್ಯ ಮತ್ತು ಬೆಂಬಲ ವೇದಿಕೆ",
    nav: {
      home: "ಮುಖಪುಟ",
      exercises: "ವ್ಯಾಯಾಮಗಳು",
      helplines: "ಸಹಾಯವಾಣಿಗಳು",
      awareness: "ಅರಿವು",
      music: "ಸಂಗೀತ",
      mood: "ಮನಸ್ಥಿತಿ ಟ್ರ್ಯಾಕರ್",
      selfCheck: "ಸ್ವಯಂ-ಪರಿಶೀಲನೆ",
      crisisHelp: "ತುರ್ತು ಸಹಾಯ: 14416",
      signIn: "ಲಾಗಿನ್",
      dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      admin: "ಆಡಳಿತ",
      logout: "ಲಾಗ್ ಔಟ್",
    },
    emergency: {
      badge: "ತುರ್ತು ಮತ್ತು ಬಿಕ್ಕಟ್ಟು ಸಹಾಯ (ಭಾರತ)",
      title: "ನೀವು ಅಥವಾ ನಿಮಗೆ ತಿಳಿದಿರುವ ಯಾರಾದರೂ ತಕ್ಷಣದ ಅಪಾಯದಲ್ಲಿದ್ದರೆ ಅಥವಾ ಆತ್ಮಹಾನಿಯ ಆಲೋಚನೆಯಲ್ಲಿದ್ದರೆ",
      desc: "ದಯವಿಟ್ಟು ತಕ್ಷಣ ತುರ್ತು ಸೇವೆಗಳು ಅಥವಾ ತರಬೇತಿ ಪಡೆದ ಮಾನವ ಸಲಹೆಗಾರರನ್ನು ಸಂಪರ್ಕಿಸಿ. MINDCARE ಬಿಕ್ಕಟ್ಟು ಸಹಾಯಕ್ಕಾಗಿ ಸ್ವಯಂಚಾಲಿತ AI ಬಳಸುವುದಿಲ್ಲ ಮತ್ತು ವೈದ್ಯಕೀಯ ಚಿಕಿತ್ಸೆಗೆ ಬದಲಿಯಲ್ಲ.",
      telemanas: "ಟೆಲಿ-ಮನಸ್: 14416",
      emergency112: "ತುರ್ತು ಸಹಾಯ: 112",
      allHelplines: "ಎಲ್ಲಾ ಪರಿಶೀಲಿಸಿದ ಸಹಾಯವಾಣಿಗಳು",
    },
    home: {
      pill: "MINDCARE • ಮಾನಸಿಕ ಆರೋಗ್ಯ ಅರಿವು ಮತ್ತು ಬೆಂಬಲ",
      titleLine1: "ನಿಮ್ಮ ಮನಸ್ಸು ಮುಖ್ಯ.",
      titleLine2: "ನಿಮ್ಮ ಭಾವನೆಗಳು ಮುಖ್ಯ.",
      intro:
        "ಭಾವನಾತ್ಮಕ ಯೋಗಕ್ಷೇಮವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು, ದೈನಂದಿನ ಒತ್ತಡ ನಿವಾರಣಾ ವ್ಯಾಯಾಮಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಲು, ಶಾಂತಗೊಳಿಸುವ ಸಂಗೀತವನ್ನು ಕೇಳಲು, ನಿಮ್ಮ ಮನಸ್ಥಿತಿಯನ್ನು ಖಾಸಗಿಯಾಗಿ ದಾಖಲಿಸಲು ಮತ್ತು ಅಧಿಕೃತ ಭಾರತೀಯ ಸಹಾಯವಾಣಿಗಳನ್ನು ಸಂಪರ್ಕಿಸಲು ರೂಪಿಸಲಾದ ಶಾಂತ ವೇದಿಕೆಗೆ ಸ್ವಾಗತ.",
      ctaExercises: "ಉಸಿರಾಟದ ವ್ಯಾಯಾಮ ಪ್ರಾರಂಭಿಸಿ",
      ctaHelplines: "ಪರಿಶೀಲಿಸಿದ ಸಹಾಯವಾಣಿ ಹುಡುಕಿ",
      ctaSelfCheck: "2-ನಿಮಿಷ ಸ್ವಯಂ-ಪರಿಶೀಲನೆ",
      checkInTitle: "ದೈನಂದಿನ ಸೌಮ್ಯ ಪರಿಶೀಲನೆ",
      checkInSub: "ಸುಲಭ, ಖಾಸಗಿ ಮತ್ತು ರೋಗನಿರ್ಣಯ ರಹಿತ",
      stat1Title: "8 ಮಾರ್ಗದರ್ಶಿತ ವ್ಯಾಯಾಮಗಳು",
      stat1Sub: "ಉಸಿರಾಟ, ನಿದ್ರೆ ಮತ್ತು 5-ನಿಮಿಷ ವಿರಾಮ",
      stat2Title: "14+ ಪರಿಶೀಲಿಸಿದ ಸಂಖ್ಯೆಗಳು",
      stat2Sub: "ಅಧಿಕೃತ ಭಾರತೀಯ ಸಹಾಯವಾಣಿಗಳು",
      stat3Title: "11 ಅರಿವಿನ ಮಾರ್ಗದರ್ಶಿಗಳು",
      stat3Sub: "ಸರಳ, ಉಪಯುಕ್ತ ನಿಭಾಯಿಸುವ ವಿಧಾನಗಳು",
      stat4Title: "ಖಾಸಗಿ ದಿನಚರಿ",
      stat4Sub: "ವಾರದ ಮತ್ತು ಮಾಸಿಕ ಮನಸ್ಥಿತಿ ಚಾರ್ಟ್‌ಗಳು",
      openAccessNote: "ತುರ್ತು ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಅರಿವಿನ ಮಾಹಿತಿಗೆ ಖಾತೆ ಅಗತ್ಯವಿಲ್ಲ.",
      pillarsHeading: "MINDCARE ಬೆಂಬಲ ವಿಭಾಗಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
      pillarsSub: "ಪ್ರತಿ ವಿಭಾಗವನ್ನು ತೆರೆಯಲು ಕೆಳಗಿನ ಕಾರ್ಡ್ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ.",
      openAction: "ತೆರೆಯಿರಿ",
      cards: [
        {
          title: "ಮಾನಸಿಕ ಆರೋಗ್ಯ ವ್ಯಾಯಾಮಗಳು",
          desc: "ಉಸಿರಾಟದ ವೃತ್ತ, 4-7-8 ತಂತ್ರ, ಮಾರ್ಗದರ್ಶಿತ ಧ್ಯಾನ, ಸ್ನಾಯು ವಿಶ್ರಾಂತಿ ಮತ್ತು 5-ನಿಮಿಷದ ಶಾಂತ ಅಭ್ಯಾಸಗಳು.",
          badge: "ಮಾರ್ಗದರ್ಶಿತ",
        },
        {
          title: "ಮಾನಸಿಕ ಆರೋಗ್ಯ ಸಹಾಯವಾಣಿ",
          desc: "ಟೆಲಿ-ಮನಸ್ (14416), ತುರ್ತು ಸಹಾಯ (112), ವಿದ್ಯಾರ್ಥಿ, ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಸಹಾಯವಾಣಿಗಳ ಹುಡುಕಬಹುದಾದ ಪಟ್ಟಿ.",
          badge: "ಪರಿಶೀಲಿಸಿದ ಮೂಲಗಳು",
        },
        {
          title: "ಮಾನಸಿಕ ಆರೋಗ್ಯ ಅರಿವು",
          desc: "ಒತ್ತಡ, ಆತಂಕ, ಖಿನ್ನತೆ, ಅತಿಯಾದ ಆಲೋಚನೆ, ಶೈಕ್ಷಣಿಕ ಒತ್ತಡ, ಬುಲ್ಲಿಯಿಂಗ್ ಮತ್ತು ವೃತ್ತಿಪರ ಸಹಾಯದ ಕುರಿತು ಸರಳ ಮಾಹಿತಿ.",
          badge: "11 ಮುಖ್ಯ ವಿಷಯಗಳು",
        },
        {
          title: "ಮಾನಸಿಕ ಶಾಂತಿಗಾಗಿ ಸಂಗೀತ",
          desc: "ಪಿಯಾನೋ, ಮಳೆ, ಸಮುದ್ರದ ಅಲೆಗಳು, ಪ್ರಕೃತಿ, ಧ್ಯಾನ ಮತ್ತು ನಿದ್ರೆಗಾಗಿ ಶಾಂತಗೊಳಿಸುವ ಧ್ವನಿಗಳು ಹಾಗೂ ಸ್ಲೀಪ್ ಟೈಮರ್.",
          badge: "8 ಧ್ವನಿಗಳು",
        },
        {
          title: "ದೈನಂದಿನ ಮನಸ್ಥಿತಿ ಮತ್ತು ದಿನಚರಿ",
          desc: "ನಿಮ್ಮ ದೈನಂದಿನ ಮನಸ್ಥಿತಿಯನ್ನು ಖಾಸಗಿಯಾಗಿ ದಾಖಲಿಸಿ, ಆಲೋಚನೆಗಳನ್ನು ಬರೆಯಿರಿ ಮತ್ತು ವಾರದ/ಮಾಸಿಕ ಚಾರ್ಟ್ ನೋಡಿ.",
          badge: "ಖಾಸಗಿ ಮತ್ತು ದೃಶ್ಯ",
        },
      ],
    },
    exercises: {
      badge: "ಸಂವಾದಾತ್ಮಕ ವಿಶ್ರಾಂತಿ ಸ್ಟುಡಿಯೋ",
      title: "ಮಾನಸಿಕ ಆರೋಗ್ಯ ವ್ಯಾಯಾಮಗಳು",
      subtitle:
        "ಉಸಿರಾಟ, ಮೈಂಡ್‌ಫುಲ್‌ನೆಸ್ ಅಥವಾ ನಿದ್ರೆಯ ವಿಶ್ರಾಂತಿ ಅಭ್ಯಾಸವನ್ನು ಆಯ್ಕೆಮಾಡಿ. ವೃತ್ತ ಮತ್ತು ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶನವನ್ನು ಅನುಸರಿಸಿ.",
      sessionsCompleted: "ಪೂರ್ಣಗೊಂಡ ಅಭ್ಯಾಸಗಳು",
      mindfulMinutes: "ಶಾಂತ ನಿಮಿಷಗಳು",
      ready: "ಸಿದ್ಧ",
      pressStart: "ಪ್ರಾರಂಭಿಸಿ ಒತ್ತಿರಿ",
      start: "ಪ್ರಾರಂಭಿಸಿ",
      resume: "ಮುಂದುವರಿಸಿ",
      pause: "ವಿರಾಮ",
      reset: "ಮರುಹೊಂದಿಸಿ",
      soundOn: "ಧ್ವನಿ ಆನ್",
      soundOff: "ವಿಶ್ರಾಂತಿ ಧ್ವನಿ",
      phaseChime: "ಹಂತದ ಗಂಟೆ",
      stepsTitle: "ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶನ",
      recentTitle: "ಇತ್ತೀಚಿನ ಪೂರ್ಣಗೊಂಡ ಅಭ್ಯಾಸಗಳು",
      markComplete: "ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ",
      videoBadge: "ಅಧಿಕೃತ ಮತ್ತು ಸಾರ್ವಜನಿಕ ವೀಡಿಯೊ ಮಾರ್ಗದರ್ಶಿಗಳು",
      videoTitle: "ಮಾರ್ಗದರ್ಶಿತ ಉಸಿರಾಟ ಮತ್ತು ಸರಳ ಯೋಗ ವೀಡಿಯೊಗಳು",
      videoSubtitle:
        "ಬೋಧಕರೊಂದಿಗೆ ಅಭ್ಯಾಸ ಮಾಡಲು ಬಯಸುತ್ತೀರಾ? MINDCARE ಒಳಗೇ ಸಣ್ಣ ಉಸಿರಾಟ ಮತ್ತು ಯೋಗ ವೀಡಿಯೊಗಳನ್ನು ವೀಕ್ಷಿಸಿ.",
      videoComfortNote: "ನಿಮ್ಮ ಆರಾಮದ ಮಿತಿಯೊಳಗೆ ಅಭ್ಯಾಸ ಮಾಡಿ; ತಲೆತಿರುಗುವಿಕೆ ಅಥವಾ ನೋವು ಅನಿಸಿದರೆ ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ.",
      watchOnYoutube: "YouTube ನಲ್ಲಿ ವೀಕ್ಷಿಸಿ",
      watchVideo: "ವೀಡಿಯೊ ನೋಡಿ",
      hideVideo: "ವೀಡಿಯೊ ಮುಚ್ಚಿ",
      phaseMap: {
        "Inhale Slowly": "ನಿಧಾನವಾಗಿ ಉಸಿರು ಒಳಗೆ ತೆಗೆದುಕೊಳ್ಳಿ",
        "Hold Softly": "ಮೃದುವಾಗಿ ಹಿಡಿದಿಡಿ",
        "Exhale Smoothly": "ನಿಧಾನವಾಗಿ ಉಸಿರು ಬಿಡಿ",
        Inhale: "ಉಸಿರು ಒಳಗೆ ತೆಗೆದುಕೊಳ್ಳಿ",
        "Hold Breath": "ಉಸಿರು ಹಿಡಿದಿಡಿ",
        "Exhale Gently": "ಮೃದುವಾಗಿ ಉಸಿರು ಬಿಡಿ",
        "Breathe In Calm": "ಶಾಂತವಾಗಿ ಉಸಿರು ತೆಗೆದುಕೊಳ್ಳಿ",
        "Release & Observe": "ಬಿಡುಗಡೆ ಮಾಡಿ ಮತ್ತು ಗಮನಿಸಿ",
        Hold: "ಹಿಡಿದಿಡಿ",
        Exhale: "ಉಸಿರು ಬಿಡಿ",
        Rest: "ವಿಶ್ರಾಂತಿ",
        "Gently Tense": "ನಿಧಾನವಾಗಿ ಬಿಗಿಗೊಳಿಸಿ",
        "Release & Melt": "ಸಡಿಲಿಸಿ ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ",
        "Notice Around You": "ಸುತ್ತಲಿನದನ್ನು ಗಮನಿಸಿ",
        "Settle Into Now": "ಈ ಕ್ಷಣದಲ್ಲಿ ನೆಲೆಸಿ",
        "Soft Inhale": "ಮೃದು ಉಸಿರು",
        "Long Exhale": "ದೀರ್ಘ ಉಸಿರು ಬಿಡಿ",
        "Inhale Refresh": "ತಾಜಾ ಉಸಿರು ತೆಗೆದುಕೊಳ್ಳಿ",
        "Exhale Fatigue": "ಆಯಾಸವನ್ನು ಉಸಿರಾಡಿ ಬಿಡಿ",
      },
    },
    helplines: {
      badge: "ಪರಿಶೀಲಿಸಿದ ಭಾರತೀಯ ಸಹಾಯವಾಣಿ ಪಟ್ಟಿ • ಸಾರ್ವಜನಿಕ ಪ್ರವೇಶ",
      title: "ಮಾನಸಿಕ ಆರೋಗ್ಯ ಸಹಾಯವಾಣಿ ಕೋಶ",
      subtitle:
        "ಪ್ರತಿ ಸಂಖ್ಯೆಯು ಅದರ ಅಧಿಕೃತ ಮೂಲ ಮತ್ತು ಕೊನೆಯ ಪರಿಶೀಲನಾ ದಿನಾಂಕವನ್ನು ತೋರಿಸುತ್ತದೆ. ಕರೆ ಮಾಡಲು ಯಾವುದೇ ಖಾತೆ ಅಗತ್ಯವಿಲ್ಲ.",
      searchPlaceholder: "ಸಹಾಯವಾಣಿ ಹೆಸರು, ಸಂಖ್ಯೆ, ವಿದ್ಯಾರ್ಥಿ, ಮಹಿಳಾ ಇತ್ಯಾದಿ ಹುಡುಕಿ...",
      allLocations: "ಎಲ್ಲಾ ಸ್ಥಳಗಳು (ಭಾರತ)",
      allCategories: "ಎಲ್ಲಾ ಸಹಾಯ ವಿಭಾಗಗಳು",
      callPrefix: "ಕರೆ ಮಾಡಿ",
      copy: "ನಕಲಿಸಿ",
      copied: "ನಕಲಿಸಲಾಗಿದೆ",
      verified: "ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
      lastVerified: "ಕೊನೆಯ ಪರಿಶೀಲನೆ",
      categories: {
        All: "ಎಲ್ಲಾ",
        "Mental Health": "ಮಾನಸಿಕ ಆರೋಗ್ಯ",
        Emergency: "ತುರ್ತು ಸಹಾಯ",
        Ambulance: "ಆಂಬ್ಯುಲೆನ್ಸ್",
        "Student Support": "ವಿದ್ಯಾರ್ಥಿ ಸಹಾಯ",
        "Women's Support": "ಮಹಿಳಾ ಸಹಾಯ",
        "Child Support": "ಮಕ್ಕಳ ಸಹಾಯ",
        "Suicide Prevention": "ಆತ್ಮಹತ್ಯೆ ತಡೆ",
      },
    },
    awareness: {
      badge: "ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶಿಗಳು • ರೋಗನಿರ್ಣಯ ರಹಿತ ಮಾಹಿತಿ",
      title: "ಮಾನಸಿಕ ಆರೋಗ್ಯ ಅರಿವು ಗ್ರಂಥಾಲಯ",
      subtitle:
        "ದೈನಂದಿನ ಭಾವನಾತ್ಮಕ ಸವಾಲುಗಳು, ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳು, ಆರೋಗ್ಯಕರ ನಿಭಾಯಿಸುವ ವಿಧಾನಗಳು ಮತ್ತು ವೃತ್ತಿಪರ ಸಹಾಯ ಯಾವಾಗ ಪಡೆಯಬೇಕು ಎಂಬುದರ ಕುರಿತು ಸರಳ ವಿವರಣೆಗಳು.",
      disclaimerTitle: "ಶೈಕ್ಷಣಿಕ ಸೂಚನೆ:",
      disclaimerBody:
        "ಈ ಲೇಖನಗಳು ಸಾಮಾನ್ಯ ಅರಿವಿಗಾಗಿ ಮಾತ್ರ. ಇವು ಯಾವುದೇ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಸ್ಥಿತಿಯನ್ನು ನಿರ್ಣಯಿಸುವುದಿಲ್ಲ ಅಥವಾ ವೈದ್ಯರು ಮತ್ತು ಮನೋವೈದ್ಯರ ಸಲಹೆಗೆ ಬದಲಿಯಲ್ಲ.",
      searchPlaceholder: "ಆತಂಕ, ಅತಿಯಾದ ಆಲೋಚನೆ, ಶೈಕ್ಷಣಿಕ ಒತ್ತಡ ಇತ್ಯಾದಿ ಹುಡುಕಿ...",
      readFull: "ಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ ಓದಿ",
      doneReading: "ಓದಿ ಮುಗಿಸಿ",
      simpleExplanation: "ಸರಳ ವಿವರಣೆ",
      commonSigns: "ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳು",
      copingStrategies: "ಆರೋಗ್ಯಕರ ನಿಭಾಯಿಸುವ ವಿಧಾನಗಳು",
      whenToSeekHelp: "ವೃತ್ತಿಪರ ಸಹಾಯ ಯಾವಾಗ ಪಡೆಯಬೇಕು",
      usefulResources: "ಉಪಯುಕ್ತ ಅಧಿಕೃತ ಸಂಪನ್ಮೂಲಗಳು",
      topics: {
        "understanding-mental-health": {
          title: "ಮಾನಸಿಕ ಆರೋಗ್ಯವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು",
          summary: "ದೈನಂದಿನ ಜೀವನದಲ್ಲಿ ಮಾನಸಿಕ ಆರೋಗ್ಯ ಎಂದರೇನು ಮತ್ತು ದೈಹಿಕ ಆರೋಗ್ಯದಂತೆ ಅದನ್ನು ಕಾಪಾಡುವುದು ಏಕೆ ಮುಖ್ಯ.",
        },
        "anxiety-and-stress": {
          title: "ಆತಂಕ ಮತ್ತು ಒತ್ತಡ",
          summary: "ನಮ್ಮ ನರವ್ಯೂಹವು ಒತ್ತಡದಲ್ಲಿ ಏಕೆ ವೇಗಗೊಳ್ಳುತ್ತದೆ ಮತ್ತು ಮನಸ್ಸು-ದೇಹವನ್ನು ಶಾಂತಗೊಳಿಸುವ ಸರಳ ವಿಧಾನಗಳು.",
        },
        "depression-awareness": {
          title: "ಖಿನ್ನತೆಯ ಕುರಿತು ಅರಿವು",
          summary: "ದೀರ್ಘಕಾಲದ ಮನೋವೇದನೆಯನ್ನು ಗುರುತಿಸುವುದು, ಸಂಕೋಚವನ್ನು ದೂರಮಾಡುವುದು ಮತ್ತು ಚೇತರಿಕೆಯ ದಾರಿಗಳು.",
        },
        overthinking: {
          title: "ಅತಿಯಾದ ಆಲೋಚನೆ (Overthinking)",
          summary: "ಮನಸ್ಸು ಒಂದೇ ವಿಷಯವನ್ನು ಮತ್ತೆ ಮತ್ತೆ ಯಾಕೆ ಯೋಚಿಸುತ್ತದೆ ಮತ್ತು ಅದರಿಂದ ಹೊರಬರುವ ವಿಧಾನ.",
        },
        loneliness: {
          title: "ಒಂಟಿತನ",
          summary: "ಜನರ ನಡುವೆಯೂ ಕಾಡುವ ಭಾವನಾತ್ಮಕ ದೂರವನ್ನು ಅರ್ಥಮಾಡಿಕೊಂಡು ಆರೋಗ್ಯಕರ ಸಂಪರ್ಕಗಳನ್ನು ಬೆಳೆಸುವುದು.",
        },
        "academic-pressure": {
          title: "ಶೈಕ್ಷಣಿಕ ಒತ್ತಡ",
          summary: "ಪರೀಕ್ಷೆಗಳು, ನಿರೀಕ್ಷೆಗಳು ಮತ್ತು ಹೋಲಿಕೆಗಳ ನಡುವೆ ಅಂಕಗಳಿಗಿಂತ ನಿಮ್ಮ ಮೌಲ್ಯವನ್ನು ರಕ್ಷಿಸಿಕೊಳ್ಳುವುದು.",
        },
        "relationship-stress": {
          title: "ಸಂಬಂಧಗಳ ಒತ್ತಡ",
          summary: "ಕುಟುಂಬ, ಸ್ನೇಹ ಮತ್ತು ಸಂಬಂಧಗಳಲ್ಲಿ ತಪ್ಪು ತಿಳುವಳಿಕೆ, ಗಡಿಗಳು ಮತ್ತು ಭಾವನಾತ್ಮಕ ಸುರಕ್ಷತೆಯನ್ನು ನಿಭಾಯಿಸುವುದು.",
        },
        bullying: {
          title: "ಬುಲ್ಲಿಯಿಂಗ್ (ಕಿರುಕುಳ)",
          summary: "ಆಫ್‌ಲೈನ್ ಮತ್ತು ಆನ್‌ಲೈನ್ ಕಿರುಕುಳವನ್ನು ಗುರುತಿಸುವುದು, ಸುರಕ್ಷತೆ ಕಾಯ್ದುಕೊಳ್ಳುವುದು ಮತ್ತು ಸಹಾಯ ಪಡೆಯುವುದು.",
        },
        "emotional-well-being": {
          title: "ಭಾವನಾತ್ಮಕ ಯೋಗಕ್ಷೇಮ",
          summary: "ಭಾವನೆಗಳನ್ನು ಗುರುತಿಸುವುದು, ಮಾನಸಿಕ ಸ್ಥಿತಿಸ್ಥಾಪಕತ್ವ ಮತ್ತು ಉತ್ತಮ ದೈನಂದಿನ ಅಭ್ಯಾಸಗಳನ್ನು ಬೆಳೆಸುವುದು.",
        },
        "self-confidence": {
          title: "ಆತ್ಮವಿಶ್ವಾಸ",
          summary: "ಕಠಿಣ ಸ್ವಯಂ-ಟೀಕೆಯನ್ನು ಬಿಟ್ಟು ಸ್ಥಿರವಾದ ಆತ್ಮಗೌರವ ಮತ್ತು ನಂಬಿಕೆಯನ್ನು ಬೆಳೆಸಿಕೊಳ್ಳುವುದು.",
        },
        "importance-of-professional-help": {
          title: "ವೃತ್ತಿಪರ ಸಹಾಯದ ಮಹತ್ವ",
          summary: "ಸಲಹೆಗಾರರು ಮತ್ತು ಮನೋವೈದ್ಯರು ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತಾರೆ ಮತ್ತು ಭಯವಿಲ್ಲದೆ ಮೊದಲ ಹೆಜ್ಜೆ ಇಡುವುದು ಹೇಗೆ.",
        },
      },
    },
    music: {
      badge: "ರಾಯಲ್ಟಿ-ರಹಿತ ಶಾಂತಗೊಳಿಸುವ ಧ್ವನಿಗಳು",
      title: "ಮಾನಸಿಕ ಶಾಂತಿಗಾಗಿ ಸಂಗೀತ",
      subtitle:
        "ವಿಶ್ರಾಂತಿ ಮತ್ತು ಮೈಂಡ್‌ಫುಲ್‌ನೆಸ್ ಬೆಂಬಲಿಸಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಪಿಯಾನೋ, ಮಳೆ, ಸಮುದ್ರದ ಅಲೆಗಳು ಮತ್ತು ನಿದ್ರೆಯ ಸಂಗೀತವನ್ನು ಆಲಿಸಿ.",
      play: "ಪ್ಲೇ ಮಾಡಿ",
      pause: "ವಿರಾಮ",
      playing: "ಚಾಲನೆಯಲ್ಲಿದೆ",
      sleepTimer: "ಸ್ಲೀಪ್ ಟೈಮರ್:",
      off: "ಆಫ್",
      favouritesOnly: "ಮೆಚ್ಚಿನವುಗಳು ಮಾತ್ರ",
      categories: {
        All: "ಎಲ್ಲಾ",
        "Peaceful Instrumental": "ಶಾಂತ ವಾದ್ಯಸಂಗೀತ",
        "Relaxing Piano": "ವಿಶ್ರಾಂತಿ ಪಿಯಾನೋ",
        "Nature Sounds": "ಪ್ರಕೃತಿ ಧ್ವನಿಗಳು",
        "Rain Sounds": "ಮಳೆಯ ಸದ್ದು",
        "Ocean Waves": "ಸಮುದ್ರದ ಅಲೆಗಳು",
        "Meditation Music": "ಧ್ಯಾನ ಸಂಗೀತ",
        "Sleep Music": "ನಿದ್ರೆಯ ಸಂಗೀತ",
        "Stress-Relief Music": "ಒತ್ತಡ ನಿವಾರಣಾ ಸಂಗೀತ",
      },
    },
    mood: {
      badge: "ಖಾಸಗಿ ಮತ್ತು ಸುರಕ್ಷಿತ ವೈಯಕ್ತಿಕ ದಿನಚರಿ",
      title: "ದೈನಂದಿನ ಮನಸ್ಥಿತಿ ಟ್ರ್ಯಾಕರ್ ಮತ್ತು ದಿನಚರಿ",
      subtitle:
        "ಇಂದು ನಿಮಗೆ ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ ಎಂಬುದನ್ನು ದಾಖಲಿಸಿ, ಖಾಸಗಿ ಆಲೋಚನೆಗಳನ್ನು ಬರೆಯಿರಿ ಮತ್ತು ನಿಮ್ಮ ವಾರದ ಹಾಗೂ ಮಾಸಿಕ ಚಾರ್ಟ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ.",
      affirmationTitle: "ಇಂದಿನ ಸಕಾರಾತ್ಮಕ ಮಾತು",
      howFeeling: "ಇಂದು ನಿಮಗೆ ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ?",
      intensity: "ಭಾವನೆಯ ತೀವ್ರತೆ",
      journalLabel: "ವೈಯಕ್ತಿಕ ಆಲೋಚನೆಗಳು (ಖಾಸಗಿ ದಿನಚರಿ)",
      journalPlaceholder: "ಇಂದು ನಿಮ್ಮ ಮನಸ್ಸಿನಲ್ಲಿರುವುದನ್ನು ಮುಕ್ತವಾಗಿ ಬರೆಯಿರಿ...",
      reflectionLabel: "ವೈಯಕ್ತಿಕ ಚಿಂತನೆ (ಇಂದಿನ ಸಣ್ಣ ಉತ್ತಮ ಹೆಜ್ಜೆ ಅಥವಾ ಕೃತಜ್ಞತೆ)",
      reflectionPlaceholder: "ಉದಾ: 10 ನಿಮಿಷ ನಡಿಗೆ ಅಥವಾ ಸ್ನೇಹಿತರೊಂದಿಗೆ ಮಾತು",
      saveBtn: "ಖಾಸಗಿಯಾಗಿ ಉಳಿಸಿ",
      savingBtn: "ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
      nonDiagnosticNote: "ಮನಸ್ಥಿತಿ ದಾಖಲೆಗಳನ್ನು ಯಾವುದೇ ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯಕ್ಕೆ ಬಳಸಲಾಗುವುದಿಲ್ಲ.",
      chartsTitle: "ಮನಸ್ಥಿತಿ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಚಾರ್ಟ್‌ಗಳು",
      chartsSub: "ನಿಮ್ಮ ಖಾಸಗಿ ದಾಖಲೆಗಳಿಂದ ರೂಪಿತ (1 = ಭಾರ/ಕಡಿಮೆ, 5 = ಶಾಂತ/ಸಕಾರಾತ್ಮಕ)",
      weekly: "ವಾರದ",
      monthly: "ಮಾಸಿಕ",
      breakdown: "ವಿಭಾಗವಾರು",
      totalEntries: "ಒಟ್ಟು ದಾಖಲೆಗಳು",
      topMood: "ಹೆಚ್ಚಿನ ಮನಸ್ಥಿತಿ",
      streak: "ನಿರಂತರ ದಿನಗಳು",
      historyTitle: "ನಿಮ್ಮ ಖಾಸಗಿ ದಿನಚರಿ ಇತಿಹಾಸ",
      xDateLabel: "ದಿನಾಂಕ (ತಿಂಗಳು-ದಿನ)",
      yScoreLabel: "ಮನಸ್ಥಿತಿ ಅಂಕ (1–5)",
      xMoodLabel: "ಮನಸ್ಥಿತಿಯ ವಿಧ",
      yCountLabel: "ದಾಖಲೆಗಳ ಸಂಖ್ಯೆ",
      scaleLegend: "ಮಾಪನ: 1 = ಭಾರ / ಕಡಿಮೆ • 3 = ಸಮತೋಲಿತ • 5 = ಶಾಂತ / ಸಕಾರಾತ್ಮಕ",
      moodNames: {
        Happy: "ಸಂತೋಷ",
        Relaxed: "ಶಾಂತ",
        Motivated: "ಪ್ರೇರಿತ",
        Anxious: "ಆತಂಕ",
        Stressed: "ಒತ್ತಡ",
        Sad: "ದುಃಖ",
        Lonely: "ಒಂಟಿತನ",
        Angry: "ಕೋಪ",
      },
    },
    selfCheck: {
      badge: "ನಿಯಮ-ಆಧಾರಿತ ಸ್ವಯಂ-ವಿಶ್ಲೇಷಣೆ • AI ರಹಿತ • ಖಾಸಗಿ",
      title: "2-ನಿಮಿಷದ ಭಾವನಾತ್ಮಕ ಯೋಗಕ್ಷೇಮ ಸ್ವಯಂ-ಪರಿಶೀಲನೆ",
      subtitle:
        "ನಿಮ್ಮ ನಿದ್ರೆ, ಮನಸ್ಥಿತಿ, ಗಮನ ಮತ್ತು ಒತ್ತಡದ ಕುರಿತು 12 ಸರಳ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ. ನಿಮ್ಮ ಅಂಕದ ಆಧಾರದ ಮೇಲೆ MINDCARE ನಲ್ಲಿ ಸೂಕ್ತ ವ್ಯಾಯಾಮ, ಸಂಗೀತ ಅಥವಾ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಸೂಚಿಸಲಾಗುತ್ತದೆ.",
      disclaimer:
        "ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಸ್ವಯಂ-ಚಿಂತನೆಗಾಗಿ ಮಾತ್ರ: ಇದು ಸರಳ ಅಂಕ ನಿಯಮಗಳನ್ನು ಬಳಸುತ್ತದೆ—AI ಅಲ್ಲ ಮತ್ತು ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆಯಲ್ಲ. ಯಾವುದೇ ರೋಗನಿರ್ಣಯ ಮಾಡುವುದಿಲ್ಲ.",
      suggestionsTitle: "MINDCARE ನಲ್ಲಿ ನಿಮಗಾಗಿ ಸೂಚಿಸಲಾದ ಚಟುವಟಿಕೆಗಳು",
      suggestionsSub: "ನಿಮ್ಮ ಉತ್ತರಗಳ ಅಂಕಗಳಿಂದ ಸರಳ ನಿಯಮಗಳ ಮೂಲಕ ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ.",
      retake: "ಮತ್ತೊಮ್ಮೆ ಪರಿಶೀಲಿಸಿ",
      back: "ಹಿಂದೆ",
      next: "ಮುಂದಿನ ಭಾಗ",
      seeResults: "ನನ್ನ ಸಲಹೆಗಳನ್ನು ನೋಡಿ",
      privacyNote: "ನಿಮ್ಮ ಉತ್ತರಗಳು ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಖಾಸಗಿಯಾಗಿರುತ್ತವೆ ಮತ್ತು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಲಾಗುವುದಿಲ್ಲ.",
    },
    footer: {
      tagline: "ನಿಮ್ಮ ಮನಸ್ಸು ಮುಖ್ಯ. ನಿಮ್ಮ ಭಾವನೆಗಳು ಮುಖ್ಯ.",
      about:
        "ಶಾಂತ ಮೈಂಡ್‌ಫುಲ್‌ನೆಸ್ ಸಾಧನಗಳು, ಪರಿಶೀಲಿಸಿದ ಭಾರತೀಯ ಸಹಾಯವಾಣಿಗಳು ಮತ್ತು ಖಾಸಗಿ ಮನಸ್ಥಿತಿ ದಾಖಲೆಯನ್ನು ನೀಡುವ ಮಾನಸಿಕ ಆರೋಗ್ಯ ವೇದಿಕೆ.",
      explore: "ವಿಭಾಗಗಳು",
      careTitle: "ಜವಾಬ್ದಾರಿಯುತ ಆರೈಕೆ ಮತ್ತು ಗೌಪ್ಯತೆ ಸೂಚನೆ",
      careDesc:
        "MINDCARE ಶೈಕ್ಷಣಿಕ ಮಾಹಿತಿ ಮತ್ತು ಸ್ವಯಂ-ಆರೈಕೆ ಸಾಧನಗಳನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ. ಇದು ಮಾನಸಿಕ ರೋಗನಿರ್ಣಯ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ತಜ್ಞ ವೈದ್ಯರ ಸಲಹೆಗೆ ಬದಲಿಯಲ್ಲ.",
      privacyLine: "ನಿಮ್ಮ ದಿನಚರಿ ಬರಹಗಳು ನಿಮ್ಮ ಖಾತೆಗೆ ಮಾತ್ರ ಸಂಪೂರ್ಣವಾಗಿ ಖಾಸಗಿಯಾಗಿರುತ್ತವೆ.",
    },
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("mindcare_lang") || "en";
    } catch {
      return "en";
    }
  });

  const changeLanguage = (nextLang) => {
    setLang(nextLang);
    try {
      localStorage.setItem("mindcare_lang", nextLang);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleLanguage = () => changeLanguage(lang === "en" ? "kn" : "en");

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang: changeLanguage,
        toggleLanguage,
        t: TRANSLATIONS[lang] || TRANSLATIONS.en,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
