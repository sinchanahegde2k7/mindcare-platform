-- MINDCARE Verified Seed Data for Supabase PostgreSQL
-- Run after schema.sql in the Supabase SQL Editor

-- 1. Verified Indian Mental Health & Support Helplines (Verified 2026-12-08)
INSERT INTO public.helplines (
    name, phone_primary, phone_secondary, category, location, availability,
    languages, description, website_url, official_source_name, official_source_url,
    last_verified_at, is_verified
) VALUES
(
    'Tele-MANAS (National Tele Mental Health Programme)',
    '14416',
    '1800-891-4416',
    'Mental Health',
    'All India (National)',
    '24/7',
    '20+ Indian Languages & English',
    'Free, round-the-clock tele-mental health counselling and referral support connecting callers with trained counsellors, clinical psychologists, and psychiatrists across India.',
    'https://telemanas.mohfw.gov.in/',
    'Ministry of Health and Family Welfare (MoHFW), Government of India',
    'https://telemanas.mohfw.gov.in/',
    '2026-12-08',
    TRUE
),
(
    'Emergency Response Support System (ERSS)',
    '112',
    '',
    'Emergency',
    'All India (National)',
    '24/7',
    'All Regional Languages, Hindi & English',
    'Pan-India single emergency response number for immediate Police, Fire, Health, and distress intervention.',
    'https://www.india.gov.in/',
    'Ministry of Home Affairs, Government of India',
    'https://www.india.gov.in/',
    '2026-12-08',
    TRUE
),
(
    'National Ambulance Service',
    '102',
    '108',
    'Ambulance',
    'All India (National)',
    '24/7',
    'Regional Languages, Hindi & English',
    'Toll-free emergency medical transport and ambulance assistance across Indian states and union territories.',
    'https://www.nhm.gov.in/',
    'National Health Mission (MoHFW), Government of India',
    'https://www.nhm.gov.in/',
    '2026-12-08',
    TRUE
),
(
    'KIRAN Mental Health Rehabilitation Helpline',
    '1800-599-0019',
    '',
    'Mental Health',
    'All India (National)',
    '24/7',
    '13 Languages including Hindi, English, Tamil, Marathi, Bengali & more',
    'Toll-free national helpline providing early screening, psychological first-aid, distress management, and crisis referrals.',
    'https://depwd.gov.in/',
    'Department of Empowerment of Persons with Disabilities (DEPwD), Government of India',
    'https://depwd.gov.in/',
    '2026-12-08',
    TRUE
),
(
    'Manodarpan Psychosocial Helpline',
    '8448440632',
    '',
    'Student Support',
    'All India (National)',
    'Daily, 8:00 AM - 8:00 PM',
    'Hindi, English & Regional Languages',
    'National tele-counselling helpline under the Ministry of Education supporting school and college students, teachers, and families with exam stress and emotional well-being.',
    'https://manodarpan.education.gov.in/',
    'Ministry of Education & NCERT, Government of India',
    'https://manodarpan.education.gov.in/',
    '2026-12-08',
    TRUE
),
(
    'Childline India (Child Helpline)',
    '1098',
    '',
    'Child Support',
    'All India (National)',
    '24/7',
    'Hindi, English & Regional Languages',
    '24-hour toll-free emergency phone outreach service for children under 18 in distress, facing abuse, neglect, or needing urgent protection, integrated with ERSS-112.',
    'https://wcd.gov.in/',
    'Ministry of Women and Child Development, Government of India',
    'https://wcd.gov.in/',
    '2026-12-08',
    TRUE
),
(
    'Women Helpline (Mission Shakti)',
    '181',
    '',
    'Women''s Support',
    'All India (National)',
    '24/7',
    'Hindi, English & State Languages',
    '24/7 toll-free telephonic assistance connecting women facing distress, violence, or emotional crises with One Stop Centres, police, legal aid, and counselling.',
    'https://www.myscheme.gov.in/',
    'Ministry of Women and Child Development (Mission Shakti), Government of India',
    'https://www.myscheme.gov.in/',
    '2026-12-08',
    TRUE
),
(
    'NCW 24x7 Women Helpline',
    '7827170170',
    '',
    'Women''s Support',
    'All India (National)',
    '24/7',
    'Hindi & English',
    'Dedicated round-the-clock helpline by the National Commission for Women offering crisis intervention, psychological counselling, and referrals to police and legal authorities.',
    'https://www.ncwwomenhelpline.in/',
    'National Commission for Women (NCW), India',
    'https://www.ncwwomenhelpline.in/',
    '2026-12-08',
    TRUE
),
(
    'Women Police Safety Helpline',
    '1091',
    '',
    'Women''s Support',
    'Major Cities & States, India',
    '24/7',
    'Hindi, English & State Languages',
    'Direct police control room helpline for women facing harassment, stalking, or immediate safety threats across Indian states.',
    'https://www.india.gov.in/',
    'State Police Control Rooms / Government of India Portal',
    'https://www.india.gov.in/',
    '2026-12-08',
    TRUE
),
(
    'NIMHANS Psychosocial Support Helpline',
    '080-46110007',
    '',
    'Mental Health',
    'Bengaluru, Karnataka (National Access)',
    '24/7',
    'English, Kannada, Hindi & Regional Languages',
    'Psychosocial and mental health support line operated by the National Institute of Mental Health and Neurosciences, Bengaluru.',
    'https://www.nimhans.ac.in/',
    'NIMHANS (Institute of National Importance, MoHFW)',
    'https://www.nimhans.ac.in/',
    '2026-12-08',
    TRUE
),
(
    'iCALL Psychosocial Helpline (TISS)',
    '9152987821',
    '022-25521111',
    'Student Support',
    'Mumbai, Maharashtra (National Access)',
    'Mon - Sat, 10:00 AM - 8:00 PM',
    'English, Hindi, Marathi, Gujarati, Bengali, Tamil & more',
    'Free, confidential telephone and email counselling run by the Tata Institute of Social Sciences for youth, students, and adults navigating emotional distress.',
    'https://icallhelpline.org/',
    'Tata Institute of Social Sciences (TISS)',
    'https://icallhelpline.org/',
    '2026-12-08',
    TRUE
),
(
    'Vandrevala Foundation Mental Health Helpline',
    '+91 9999666555',
    '',
    'Suicide Prevention',
    'All India (National)',
    '24/7',
    'English, Hindi & Regional Languages',
    'Free 24/7 crisis intervention and mental health counselling via voice call and WhatsApp support across India.',
    'https://www.vandrevalafoundation.com/',
    'Vandrevala Foundation',
    'https://www.vandrevalafoundation.com/',
    '2026-12-08',
    TRUE
),
(
    'SNEHA Suicide Prevention Helpline',
    '+91 44 2464 0050',
    '+91 44 2464 0060',
    'Suicide Prevention',
    'Chennai, Tamil Nadu (National Access)',
    '24/7',
    'English & Tamil',
    'Confidential, non-judgmental emotional support for individuals experiencing severe distress, depression, or thoughts of self-harm.',
    'https://snehaindia.org/',
    'SNEHA Chennai',
    'https://snehaindia.org/',
    '2026-12-08',
    TRUE
),
(
    'AASRA Suicide Prevention Helpline',
    '+91 98204 66728',
    '',
    'Suicide Prevention',
    'Navi Mumbai, Maharashtra (National Access)',
    '24/7',
    'English & Hindi',
    '24/7 crisis support helpline assisting people feeling overwhelmed, hopeless, or at risk of self-harm.',
    'https://depwd.gov.in/',
    'DEPwD Official Directory / AASRA',
    'https://depwd.gov.in/',
    '2026-12-08',
    TRUE
)
ON CONFLICT DO NOTHING;

-- 2. Relaxation Music Tracks (Playable royalty-free local studio audio loops)
INSERT INTO public.music_tracks (
    title, artist, category, duration_seconds, audio_url, description, license_info, is_active
) VALUES
(
    'Morning Mist Over Hills',
    'MINDCARE Soundscape Studio',
    'Peaceful Instrumental',
    24,
    '/audio/peaceful-instrumental.wav',
    'Warm layered harmonic pads and soft chime overtones designed for quiet reflection.',
    'CC0 / Original Royalty-Free MINDCARE Studio Audio',
    TRUE
),
(
    'Moonlit Keys in C Major',
    'MINDCARE Soundscape Studio',
    'Relaxing Piano',
    24,
    '/audio/relaxing-piano.wav',
    'Gentle felt-piano chord arpeggios at a slow 60 BPM tempo to invite calm.',
    'CC0 / Original Royalty-Free MINDCARE Studio Audio',
    TRUE
),
(
    'Quiet Forest Breeze',
    'MINDCARE Soundscape Studio',
    'Nature Sounds',
    24,
    '/audio/nature-sounds.wav',
    'Soft wind rustling through foliage paired with distant airy harmonic warmth.',
    'CC0 / Original Royalty-Free MINDCARE Studio Audio',
    TRUE
),
(
    'Monsoon Window Rain',
    'MINDCARE Soundscape Studio',
    'Rain Sounds',
    24,
    '/audio/rain-sounds.wav',
    'Steady filtered pink-noise rainfall that masks distracting background noise.',
    'CC0 / Original Royalty-Free MINDCARE Studio Audio',
    TRUE
),
(
    'Calm Shoreline Swells',
    'MINDCARE Soundscape Studio',
    'Ocean Waves',
    24,
    '/audio/ocean-waves.wav',
    'Rhythmic rolling ocean surf rising and receding smoothly every 6 seconds.',
    'CC0 / Original Royalty-Free MINDCARE Studio Audio',
    TRUE
),
(
    'Stillness Within (432 Hz Resonance)',
    'MINDCARE Soundscape Studio',
    'Meditation Music',
    24,
    '/audio/meditation-music.wav',
    'Resonant singing-bowl shimmer and warm harmonic drone for mindful breathing.',
    'CC0 / Original Royalty-Free MINDCARE Studio Audio',
    TRUE
),
(
    'Starlight Drift Lullaby',
    'MINDCARE Soundscape Studio',
    'Sleep Music',
    24,
    '/audio/sleep-music.wav',
    'Ultra-soft low-pass warm tones crafted to ease the mind before sleep.',
    'CC0 / Original Royalty-Free MINDCARE Studio Audio',
    TRUE
),
(
    'Gentle Horizon Reset',
    'MINDCARE Soundscape Studio',
    'Stress-Relief Music',
    24,
    '/audio/stress-relief.wav',
    'Balanced acoustic-style plucked tones and soothing chords to unwind after a demanding day.',
    'CC0 / Original Royalty-Free MINDCARE Studio Audio',
    TRUE
)
ON CONFLICT DO NOTHING;

-- 3. Mental Health Awareness Articles (11 Core Topics)

INSERT INTO public.awareness_articles (
    slug, title, category, summary, simple_explanation,
    common_signs, coping_strategies, when_to_seek_help,
    useful_resources, illustration_key, is_published
) VALUES (
    'understanding-mental-health',
    'Understanding Mental Health',
    'Foundations',
    'What mental health means in everyday life and why caring for our emotional well-being matters just as much as physical health.',
    'Mental health includes our emotional, psychological, and social well-being. It shapes how we think, feel, handle daily challenges, relate to others, and make choices. Just like physical health, mental health moves along a spectrum and fluctuates over time—having difficult weeks does not mean anything is ''broken'' about you.',
    '["Noticeable changes in sleep or appetite patterns", "Feeling persistently drained even after resting", "Difficulty concentrating on everyday tasks or studies", "Withdrawing from friends, family, or enjoyable hobbies"]'::jsonb,
    '["Build a gentle daily routine with consistent sleep and meal times", "Talk openly with a trusted friend, family member, or mentor", "Take short screen-free breaks outdoors or practice slow breathing", "Treat yourself with the same kindness you would offer a close friend"]'::jsonb,
    'If emotional distress lasts longer than two weeks, interferes with daily responsibilities, or feels hard to carry alone, reach out to a qualified counsellor, doctor, or Tele-MANAS (14416).',
    '[{"label": "Tele-MANAS National Portal (MoHFW)", "url": "https://telemanas.mohfw.gov.in/"}, {"label": "WHO Mental Health Overview", "url": "https://www.who.int/health-topics/mental-health"}]'::jsonb,
    'lotus',
    TRUE
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.awareness_articles (
    slug, title, category, summary, simple_explanation,
    common_signs, coping_strategies, when_to_seek_help,
    useful_resources, illustration_key, is_published
) VALUES (
    'anxiety-and-stress',
    'Anxiety and Stress',
    'Everyday Stress',
    'Understanding why our nervous system goes into overdrive and practical ways to calm the body and mind.',
    'Stress is the body''s natural response to pressure or a deadline, while anxiety is a feeling of persistent worry or unease that can linger even when an immediate threat has passed. Your heart racing or shallow breathing is your nervous system trying to protect you—it can be gently soothed through grounding and breathing.',
    '["Restlessness, racing thoughts, or feeling ''on edge''", "Tightness in the shoulders, neck, or chest", "Rapid heartbeat, sweaty palms, or upset stomach", "Trouble falling asleep because your mind keeps planning or worrying"]'::jsonb,
    '["Practice 4-7-8 breathing or slow belly breathing for 3\u20135 minutes", "Use the 5-4-3-2-1 sensory grounding exercise to return to the present", "Write worries down on paper and separate what you can act on today from what you cannot", "Reduce excess caffeine and take brief movement breaks"]'::jsonb,
    'Seek professional support if worry feels uncontrollable most days, triggers panic episodes, or leads you to avoid school, work, or social life.',
    '[{"label": "NIMHANS Bengaluru", "url": "https://www.nimhans.ac.in/"}, {"label": "Tele-MANAS 24/7 Helpline (14416)", "url": "https://telemanas.mohfw.gov.in/"}]'::jsonb,
    'breeze',
    TRUE
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.awareness_articles (
    slug, title, category, summary, simple_explanation,
    common_signs, coping_strategies, when_to_seek_help,
    useful_resources, illustration_key, is_published
) VALUES (
    'depression-awareness',
    'Depression Awareness',
    'Emotional Health',
    'Recognizing persistent low mood, overcoming stigma, and knowing that support and recovery are possible.',
    'Everyone feels sad after a setback or loss, which is a normal human emotion. Depression is different—it is a persistent heaviness, emptiness, or loss of interest that lingers for weeks and makes everyday tasks feel exhausting. It is not laziness or personal weakness, and effective professional support is available.',
    '["Persistent sadness, emptiness, or numbness lasting two weeks or more", "Losing interest in activities, music, or people you used to enjoy", "Low energy, slowed movements, or feeling constantly exhausted", "Strong feelings of guilt, self-criticism, or hopelessness"]'::jsonb,
    '["Break tasks into tiny, manageable steps instead of expecting full energy", "Stay gently connected\u2014send even a brief text to someone you trust", "Get morning sunlight and maintain gentle hydration and meals", "Avoid self-isolation and speak with a healthcare professional or counsellor"]'::jsonb,
    'Please contact a doctor, mental health professional, or Tele-MANAS (14416) if low mood lasts over two weeks. If you ever have thoughts of harming yourself, call 14416 or 112 immediately.',
    '[{"label": "Tele-MANAS (14416)", "url": "https://telemanas.mohfw.gov.in/"}, {"label": "Vandrevala Foundation Helpline", "url": "https://www.vandrevalafoundation.com/"}]'::jsonb,
    'sunrise',
    TRUE
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.awareness_articles (
    slug, title, category, summary, simple_explanation,
    common_signs, coping_strategies, when_to_seek_help,
    useful_resources, illustration_key, is_published
) VALUES (
    'overthinking',
    'Overthinking',
    'Thought Patterns',
    'Why the mind replays conversations and ''what-if'' scenarios, and how to step off the mental treadmill.',
    'Overthinking happens when the brain tries to solve uncertainty by replaying past moments or rehearsing worst-case futures over and over. While reflection helps us learn, rumination drains energy without producing solutions.',
    '["Replaying past conversations wishing you had said something different", "Struggling to make small decisions out of fear of making the wrong choice", "Mental fatigue from constant ''what if'' scenarios", "Difficulty relaxing during quiet moments or at bedtime"]'::jsonb,
    '["Schedule a 10-minute ''worry window'' earlier in the day so thoughts don''t take over bedtime", "Ask yourself: ''Is this thought helpful right now, or just repetitive?''", "Shift from thinking to gentle physical action\u2014a short walk, stretching, or tidying a desk", "Journal unfiltered thoughts for 5 minutes to clear mental clutter"]'::jsonb,
    'If intrusive or repetitive thoughts feel distressing, hard to pause, or disrupt your sleep and work, speaking with a counsellor trained in cognitive-behavioral strategies can help.',
    '[{"label": "iCALL Psychosocial Helpline (TISS)", "url": "https://icallhelpline.org/"}]'::jsonb,
    'waves',
    TRUE
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.awareness_articles (
    slug, title, category, summary, simple_explanation,
    common_signs, coping_strategies, when_to_seek_help,
    useful_resources, illustration_key, is_published
) VALUES (
    'loneliness',
    'Loneliness',
    'Connection',
    'Understanding emotional disconnection—even in a crowd—and nurturing meaningful, low-pressure connections.',
    'Loneliness is not simply being alone; it is the painful gap between the connection we have and the connection we wish we had. You can feel lonely in a busy hostel, office, or family home. Reaching out in small ways helps rebuild belonging.',
    '["Feeling unseen, misunderstood, or disconnected around others", "Scrolling social media and feeling more isolated afterward", "Hesitating to reach out out of fear of bothering people", "Low motivation to join group activities"]'::jsonb,
    '["Start with low-pressure interactions: greet a neighbor, join a study group, or volunteer", "Reconnect with one old friend through a simple voice note or message", "Spend time in shared public spaces like a library, park, or community club", "Use a helpline or peer support community whenever you need a kind, listening ear"]'::jsonb,
    'If prolonged loneliness is leading to deep sadness, withdrawal, or hopelessness, reach out to a counsellor or call Tele-MANAS (14416) or iCALL (9152987821).',
    '[{"label": "iCALL Counselling (TISS)", "url": "https://icallhelpline.org/"}, {"label": "Tele-MANAS Portal", "url": "https://telemanas.mohfw.gov.in/"}]'::jsonb,
    'bridge',
    TRUE
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.awareness_articles (
    slug, title, category, summary, simple_explanation,
    common_signs, coping_strategies, when_to_seek_help,
    useful_resources, illustration_key, is_published
) VALUES (
    'academic-pressure',
    'Academic Pressure',
    'Students & Youth',
    'Balancing exams, expectations, and comparison while protecting your self-worth beyond grades.',
    'Competitive exams, parental expectations, career uncertainty, and peer comparison can make students feel that one score defines their entire future. Healthy effort thrives on rest, steady pacing, and remembering that there are many meaningful paths forward.',
    '["Constant fear of disappointing family or falling behind peers", "Skipping sleep or meals to study without retaining information", "Headaches, irritability, or panic before tests or results", "Tying your entire self-worth to marks or rankings"]'::jsonb,
    '["Study in focused 25\u201340 minute blocks followed by genuine 5\u201310 minute breaks", "Prioritize 7\u20138 hours of sleep\u2014memory consolidation happens during sleep", "Talk honestly with a trusted teacher, parent, or school counsellor about workload", "Call Manodarpan (8448440632) for free student-focused psychosocial support"]'::jsonb,
    'If exam stress triggers severe panic, ongoing sleeplessness, or thoughts of giving up, speak immediately with Manodarpan (8448440632), Tele-MANAS (14416), or a trusted adult.',
    '[{"label": "Manodarpan (Ministry of Education)", "url": "https://manodarpan.education.gov.in/"}, {"label": "NCERT Student Wellness Resources", "url": "https://ncert.nic.in/"}]'::jsonb,
    'compass',
    TRUE
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.awareness_articles (
    slug, title, category, summary, simple_explanation,
    common_signs, coping_strategies, when_to_seek_help,
    useful_resources, illustration_key, is_published
) VALUES (
    'relationship-stress',
    'Relationship Stress',
    'Relationships',
    'Navigating misunderstandings, boundaries, and emotional safety in family, friendship, and partner dynamics.',
    'Relationships bring warmth and support, yet conflicts, unmet expectations, or unclear boundaries can cause deep emotional strain. Healthy relationships allow honest communication, mutual respect, and personal space.',
    '["Feeling anxious or walking on eggshells around someone close", "Frequent miscommunication that turns into unresolved tension", "Neglecting your own needs or rest to keep others happy", "Emotional exhaustion after interactions"]'::jsonb,
    '["Use calm ''I feel...'' statements rather than blame during difficult conversations", "Set clear, respectful boundaries around your time and emotional bandwidth", "Pause heated discussions until both people feel calm enough to listen", "Seek outside perspective from a trusted mentor or relationship counsellor"]'::jsonb,
    'If a relationship involves emotional abuse, intimidation, coercion, or physical harm, seek confidential support immediately via Women Helpline (181), NCW (7827170170), or Emergency (112).',
    '[{"label": "NCW 24x7 Women Helpline", "url": "https://www.ncwwomenhelpline.in/"}, {"label": "iCALL Helpline", "url": "https://icallhelpline.org/"}]'::jsonb,
    'heart',
    TRUE
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.awareness_articles (
    slug, title, category, summary, simple_explanation,
    common_signs, coping_strategies, when_to_seek_help,
    useful_resources, illustration_key, is_published
) VALUES (
    'bullying',
    'Bullying',
    'Safety & Support',
    'Recognizing offline and online bullying, protecting your safety, and knowing it is never your fault.',
    'Bullying is repeated hurtful behavior—verbal teasing, social exclusion, physical intimidation, or cyberbullying—where someone tries to exercise power over another person. Whether it happens at school, college, or online, no one deserves to be treated with cruelty.',
    '["Dreading going to school, college, or checking messages", "Sudden drop in confidence, quietness, or unexplained somatic aches", "Receiving hurtful messages, rumors, or unwanted posts online", "Feeling ashamed or blaming yourself for someone else''s behavior"]'::jsonb,
    '["Save screenshots or records of online harassment and block/report abusive accounts", "Tell a trusted parent, teacher, institutional anti-ragging cell, or friend\u2014silence protects the bully, not you", "Stay close to supportive peers in shared spaces", "For under-18 youth in distress, Childline (1098) offers free 24/7 confidential help"]'::jsonb,
    'Reach out promptly if bullying affects your safety, sleep, or emotional well-being. Call Childline (1098), Manodarpan (8448440632), or Emergency (112) in urgent situations.',
    '[{"label": "Ministry of Women & Child Development (1098)", "url": "https://wcd.gov.in/"}, {"label": "Cyber Crime Reporting Portal India", "url": "https://cybercrime.gov.in/"}]'::jsonb,
    'shield',
    TRUE
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.awareness_articles (
    slug, title, category, summary, simple_explanation,
    common_signs, coping_strategies, when_to_seek_help,
    useful_resources, illustration_key, is_published
) VALUES (
    'emotional-well-being',
    'Emotional Well-being',
    'Foundations',
    'Building emotional literacy, resilience, and everyday habits that help you weather life''s ups and downs.',
    'Emotional well-being doesn''t mean feeling happy 100% of the time. It means noticing your feelings—joy, anger, grief, or calm—without judgment, expressing them safely, and having tools to steady yourself during hard days.',
    '["Ability to name what you are feeling (''anxious'', ''overwhelmed'', ''grateful'')", "Knowing when you need rest versus when you need connection", "Recovering gradually after stressful events", "Practicing healthy boundaries with work and social media"]'::jsonb,
    '["Check in with yourself daily using a mood tracker or brief 2-line journal", "Pair physical care (sleep, water, movement) with quiet relaxation", "Notice one small thing each evening that went okay or brought comfort", "Celebrate effort and progress, not only big milestones"]'::jsonb,
    'You don''t have to wait for a crisis to seek support—speaking with a counsellor can help you build stronger coping habits at any stage of life.',
    '[{"label": "Tele-MANAS Wellness Resources", "url": "https://telemanas.mohfw.gov.in/"}]'::jsonb,
    'leaf',
    TRUE
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.awareness_articles (
    slug, title, category, summary, simple_explanation,
    common_signs, coping_strategies, when_to_seek_help,
    useful_resources, illustration_key, is_published
) VALUES (
    'self-confidence',
    'Self-Confidence',
    'Personal Growth',
    'Letting go of harsh inner criticism and cultivating quiet, steady self-trust.',
    'Self-confidence is not about being the loudest person in the room or never making mistakes. It is trusting that you can learn, adapt, and treat yourself with dignity even when something feels unfamiliar or imperfect.',
    '["Constant self-doubt or harsh internal comparisons with others", "Dismissing your own achievements as ''just luck''", "Avoiding new opportunities out of fear of looking foolish", "Over-apologizing even when you haven''t done anything wrong"]'::jsonb,
    '["Notice harsh self-talk and gently reframe it into factual, supportive language", "Keep a small ''wins & strengths'' list of challenges you have already overcome", "Take small, achievable steps outside your comfort zone and acknowledge your courage", "Limit comparison triggers on social media"]'::jsonb,
    'If persistent low self-worth stops you from pursuing education, work, or healthy friendships, a counsellor can help you unpack underlying beliefs safely.',
    '[{"label": "iCALL Youth & Adult Support", "url": "https://icallhelpline.org/"}]'::jsonb,
    'spark',
    TRUE
) ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.awareness_articles (
    slug, title, category, summary, simple_explanation,
    common_signs, coping_strategies, when_to_seek_help,
    useful_resources, illustration_key, is_published
) VALUES (
    'importance-of-professional-help',
    'Importance of Professional Help',
    'Getting Support',
    'How counsellors, psychologists, and psychiatrists help—and how to take the first step without fear.',
    'Self-care tools like breathing, music, and journaling are wonderful daily supports, but they are not a substitute for trained professional care when distress is deep or persistent. Seeking therapy or medical guidance is a sign of strength and self-respect.',
    '["Emotional pain that does not ease after weeks of self-care", "Difficulty functioning at school, university, work, or home", "Overwhelming grief, trauma, panic attacks, or persistent insomnia", "Feeling unsafe or unsure how to keep going"]'::jsonb,
    '["Start with a free, confidential call to Tele-MANAS (14416) or KIRAN (1800-599-0019)", "Write down 3 things you have been experiencing before your first appointment", "Ask about student counselling cells at your school or university", "Remember it is okay to try more than one counsellor until you find the right fit"]'::jsonb,
    'Whenever you want trained, confidential guidance—and urgently if you or someone you know is in immediate danger, call 14416 (Tele-MANAS) or 112 (Emergency) right away.',
    '[{"label": "Tele-MANAS (24/7 Free Govt Helpline)", "url": "https://telemanas.mohfw.gov.in/"}, {"label": "NIMHANS Bengaluru", "url": "https://www.nimhans.ac.in/"}]'::jsonb,
    'care',
    TRUE
) ON CONFLICT (slug) DO NOTHING;
