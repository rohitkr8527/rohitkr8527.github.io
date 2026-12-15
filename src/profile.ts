export const profile = {
  name: 'Rohit Kumar',
  targetRole: 'Data Analyst · Business Analytics · BI',
  summary: 'I use SQL, Python and Power BI to investigate where leads drop out, where procurement spend concentrates, and which customers are likely to respond to an offer.',
  location: 'Faridabad, India',
  relocation: 'Open to relocation anywhere',
  portrait: '/rohit-kumar.jpg',
  email: 'rohitkr7518@gmail.com',
  github: 'https://github.com/rohitkr8527',
  linkedin: 'https://www.linkedin.com/in/rohitkmr8527/',
  kaggle: 'https://www.kaggle.com/rohit8527kmr7518',
  huggingFace: 'https://huggingface.co/rohitkmr8527',
  model: 'https://huggingface.co/rohitkmr8527/privacyguard-qwen3-4b-qlora',
  resumePdf: '/Rohit-Kumar-Resume.pdf',
}

export const education = {
  school: 'IIT Guwahati',
  degree: 'B.Tech in Chemical Science and Technology',
  dates: '2022–2026',
  url: 'https://www.iitg.ac.in/',
}

export const experience = {
  company: 'Maksasoft',
  role: 'AI Engineer Intern',
  dates: 'May–Dec 2026',
  location: 'Remote',
  summary: 'I built a voice assistant that answers typed and spoken questions in English and 11 Indian languages using a voice cloned from one recording provided with consent.',
  contributions: [
    { title: 'Streaming voice assistant', detail: 'Built a Python and FastAPI backend that connects speech recognition, an LLM and text-to-speech. Streamed text and audio over WebSockets so playback could begin before the full reply was generated.' },
    { title: 'Zero-shot voice cloning', detail: 'Built a voice enrollment pipeline that extracts 3–10 seconds of clear speech from a single 8–30 second recording provided with consent and verifies that the transcript matches the exact audio used for cloning.' },
    { title: 'Speech synthesis in 12 languages', detail: 'Migrated text-to-speech to Maya 2 Native on Modal GPUs for English and 11 Indian languages. Added language routing so users could mirror their input language, set a preference or switch languages for a single reply.' },
  ],
}

export const capabilities = [
  { title: 'Data & Business Analytics', description: 'Model customer and vendor data, define KPIs, and translate funnel, cohort and inventory analysis into decisions.', tools: 'SQL · Python · Power BI · SciPy', href: '/work/b2b-growth-funnel/' },
  { title: 'Business Intelligence', description: 'Define KPIs and build reporting views for stage conversion, acquisition cost and cohort performance.', tools: 'Power BI · DAX · MySQL', href: '/work/b2b-growth-funnel/' },
  { title: 'Predictive Analytics', description: 'Evaluate classifiers on imbalanced data and quantify the trade-offs behind a decision threshold.', tools: 'CatBoost · scikit-learn · pandas', href: '/work/vehicle-insurance-interest/' },
  { title: 'Analytics Automation', description: 'Build tools that turn business questions into query results, documented analysis and evidence-backed answers.', tools: 'MySQL · Python · FastAPI · LLM evaluation', href: '/work/ai-data-analyst/' },
]
