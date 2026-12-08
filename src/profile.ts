export const profile = {
  name: 'Rohit Kumar',
  targetRole: 'Applied AI / ML Engineer',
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
  { title: 'AI & Generative AI', description: 'Build and evaluate systems for grounded question answering, agent orchestration and privacy-aware language models.', tools: 'RAG · QLoRA · Qdrant · LLM evaluation', href: '/work/ai-data-analyst/' },
  { title: 'Engineering & MLOps', description: 'Serve models through typed APIs and package versioned artifacts for cloud delivery.', tools: 'FastAPI · Docker · GitHub Actions · AWS · Azure', href: 'https://github.com/rohitkr8527/sentiment-analysis' },
  { title: 'Machine Learning & Data Science', description: 'Design reproducible experiments, handle class imbalance and select thresholds against held-out evidence.', tools: 'CatBoost · scikit-learn · pandas', href: '/work/vehicle-insurance-interest/' },
  { title: 'Data & Business Analytics', description: 'Model customer and vendor data, define KPIs, and translate funnel, cohort and inventory analysis into decisions.', tools: 'SQL · Python · Power BI · SciPy', href: '/work/b2b-growth-funnel/' },
]

