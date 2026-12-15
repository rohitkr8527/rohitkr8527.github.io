export const profile = {
  name: 'Rohit Kumar',
  targetRole: 'Data Analyst | Business Intelligence',
  summary: 'I use SQL, Python and Power BI to analyze sales funnels, supplier spending and customer behavior.',
  location: 'Faridabad, India',
  relocation: 'Open to relocation',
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
    { title: 'Language routing', detail: 'Ran Maya 2 Native on Modal GPUs and added language selection. Users could match their input language, set a preference or switch languages for one reply.' },
  ],
}

export const capabilities = [
  { title: 'Data Analysis', tools: 'SQL · Python · pandas · SciPy' },
  { title: 'Business Intelligence', tools: 'Power BI · DAX · MySQL' },
  { title: 'Predictive Analytics', tools: 'CatBoost · scikit-learn · SMOTEENN' },
  { title: 'Analytics Automation', tools: 'MySQL · Python · FastAPI · LLM evaluation' },
]
