export const categories = {
  analytics: 'Analytics',
  ml: 'Machine Learning',
  ai: 'Applied AI',
  engineering: 'MLOps',
} as const

export type Category = keyof typeof categories
export type Source = { label: string; url: string }
export type Media = { file: string; alt: string; label: string; video?: { file: string; transcript: string } }
export type Metric = { value: string; label: string; detail: string }
export type Project = {
  slug: string
  title: string
  repo: string
  categories: Category[]
  stack: string[]
  summary: string
  result: string
  accent: 'green' | 'sand' | 'blue'
  metrics?: Metric[]
  media?: Media[]
  flow: [string, string][]
  sections: [string, string[]][]
  sources?: Source[]
}

const root = 'https://github.com/rohitkr8527/'
export const repoUrl = (name: string) => root + name
const source = (repo: string, path: string, label: string): Source => ({ label, url: repoUrl(repo) + '/blob/main/' + path })
const analyst = 'ai-data-analyst'
const growth = 'B2B-Growth-Funnel-Analytics'
const privacy = 'PrivacyGuard'
const video = 'Youtube_Video_Q-A_System'
const insurance = 'vehicle-insurance-churn'
const vendor = 'vendor-performance-data-analysis'

export const selectedProjects: Project[] = [
  {
    slug: 'b2b-growth-funnel', title: 'B2B Growth Funnel & Marketing Analytics', repo: growth, categories: ['analytics'],
    stack: ['MySQL', 'Python', 'pandas', 'Power BI', 'DAX'], accent: 'sand',
    summary: 'Analyzed 500 leads by funnel stage, acquisition channel and cohort in MySQL and Power BI.',
    result: '147 of 298 marketing-qualified leads progressed to sales qualification',
    metrics: [
      { value: '9.60%', label: 'Lead-to-customer conversion', detail: '48 customers from 500 leads' },
      { value: '$585.61K', label: 'Revenue in the dataset', detail: 'Across six acquisition channels' },
      { value: '$414.73', label: 'Acquisition cost per customer', detail: 'Overall ROAS 29.42×' },
    ],
    media: [
      { file: 'growth-executive.png', label: 'Executive overview', alt: 'Power BI executive report showing lead volume, customers, revenue and acquisition efficiency.' },
      { file: 'growth-funnel.png', label: 'Funnel & velocity · portfolio redraw', alt: 'Stage counts and conversion rates from the source funnel, including the 49.3 percent progression from marketing to sales qualification.' },
      { file: 'growth-channels.png', label: 'Channel & campaigns · portfolio redraw', alt: 'Channel performance table with acquired leads, customers, attributed revenue, acquisition cost and ROAS.' },
      { file: 'growth-segments.png', label: 'Segment analysis · portfolio redraw', alt: 'Tables comparing conversion by company size and industry on the cleaned lead and funnel data.' },
      { file: 'growth-cohorts.png', label: 'Cohorts · portfolio redraw', alt: 'Monthly lead-to-customer conversion bars and a trailing three-month conversion line, with one label per bar.' },
    ],
    flow: [
      ['Validate inputs', 'Python audits lead and stage-event data for completeness, ordering and valid relationships.'],
      ['Model the funnel', 'MySQL separates campaign dimensions, acquired leads and funnel events.'],
      ['Measure outcomes', 'SQL views support stage conversion, acquisition economics, segment comparisons and cohorts.'],
      ['Report in Power BI', 'Five report views let teams examine acquisition, funnel performance and sales velocity.'],
    ],
    sections: [
      ['Funnel conversion', ['147 of 298 marketing-qualified leads reached sales qualification. Leads that converted took an average of 41.2 days to become customers.']],
      ['Channel performance', ['Referral generated about 52% of attributed revenue from 83 of 500 leads. Its lead-to-customer conversion rate was 25.30%, compared with 12.61% for Email. Together the two channels accounted for about 78% of attributed revenue.']],
      ['Recommended follow-up', ['Review the qualification criteria with sales. Test a change in channel spending and track conversion and acquisition cost by cohort. The current data assigns revenue to channels and cannot measure the effect of changing spend.']],
    ],
    sources: [
      source(growth, 'README.md', 'Dataset, KPI definitions and recommendations'),
      source(growth, 'sql/03_funnel_analysis.sql', 'Funnel analysis queries'),
      source(growth, 'sql/06_trend_cohort_analysis.sql', 'Trend and cohort queries'),
      { label: 'Original Power BI screenshots', url: repoUrl(growth) + '/tree/main/powerbi/screenshots' },
    ],
  },
  {
    slug: 'vendor-performance', title: 'Vendor Performance & Inventory Analytics', repo: vendor, categories: ['analytics', 'ml'],
    stack: ['SQLite', 'Python', 'pandas', 'SciPy', 'Power BI'], accent: 'sand',
    summary: 'Joined purchasing, sales and stock records to measure supplier concentration, margins and ending inventory.',
    result: 'The top 10 vendors account for 65.33% of procurement spend',
    metrics: [
      { value: '~15.6M', label: 'Source records analyzed', detail: 'Six input tables' },
      { value: '65.33%', label: 'Top-10 vendor concentration', detail: 'Share of procurement spend' },
      { value: '$79.70M', label: 'Ending inventory at retail', detail: 'Snapshot-based valuation' },
    ],
    media: [
      { file: 'vendors-pareto.png', label: 'Vendor procurement concentration · portfolio redraw', alt: 'Top ten vendors account for 65.33 percent of procurement spend, with 34.67 percent across remaining vendors.' },
      { file: 'vendors-cost.png', label: 'Purchase volume and unit cost · portfolio redraw', alt: 'Mean and median unit purchase cost for small, medium and large purchase orders.' },
    ],
    flow: [
      ['Ingest', 'Load six retail CSVs into SQLite in chunks.'],
      ['Aggregate', 'Build a vendor–brand summary from purchasing, sales, pricing and freight data.'],
      ['Analyze', 'Study procurement Pareto, profitability, inventory and confidence intervals in Python.'],
      ['Report', 'Build DAX measures and visual summaries in Power BI for sourcing and inventory decisions.'],
    ],
    sections: [
      ['Supplier concentration', ['Ten vendors accounted for 65.33% of the dataset’s $321.90M in procurement spend. Start a supplier contingency review with those vendors and check which brands have few alternatives.']],
      ['How profit and inventory are estimated', ['On sales matched to purchase costs, estimated gross profit was $138.47M and weighted gross margin was 30.66%. The calculation uses weighted purchase cost by vendor and brand.', 'The $79.70M ending inventory estimate values the stock snapshot at retail prices.']],
      ['Statistical checks and follow-up', ['I compared margins across vendor tiers and unit costs across order sizes. Larger orders had lower unit costs in this dataset. Differences in vendors or product mix could explain some of that gap.', 'Review high-value stock with low sell-through and test small promotions on high-margin brands.']],
    ],
    sources: [
      source(vendor, 'README.md', 'KPI definitions, assumptions and decision summary'),
      source(vendor, 'data/DATA_CARD.md', 'Input datasets and coverage'),
      source(vendor, 'notebooks/02_vendor_performance_and_business_analytics.ipynb', 'Statistical analysis notebook'),
      source(vendor, 'dashboard/vendor_performance.pbix', 'Power BI report file'),
    ],
  },
  {
    slug: 'ai-data-analyst', title: 'Multi-Agent AI Data Analyst', repo: analyst, categories: ['analytics', 'ai', 'engineering'],
    stack: ['FastAPI', 'MySQL', 'Python', 'Docker', 'React'], accent: 'green',
    summary: 'Built a tool that answers business questions with read-only SQL and shows the results behind each answer.',
    result: 'In the demo, lower sales volume and a shift in product mix drove the motorcycle revenue decline',
    metrics: [
      { value: '48/48', label: 'Historical cases passed', detail: 'Classicmodels baseline, including a targeted rerun' },
      { value: '50', label: 'Current evaluation cases', detail: 'Across nine categories' },
      { value: '4.7 s', label: 'Historical median latency', detail: '14.8 s at p95' },
    ],
    media: [{ file: 'analyst-poster.webp', label: 'Recorded investigation walkthrough', alt: 'The AI Data Analyst interface showing the investigation trace and evidence collected for a motorcycle revenue decline.',
      video: { file: 'analyst-demo.mp4', transcript: '/work/ai-data-analyst/#replay' } }],
    flow: [
      ['Plan', 'The planner uses the schema catalog to choose a direct lookup or a multi-step investigation.'],
      ['Query', 'A SQL analyst requests data through a read-only MySQL gateway with sqlglot AST validation.'],
      ['Analyze', 'A Python analyst or a deterministic calculator works on evidence in a disposable Docker container.'],
      ['Review', 'The orchestrator resolves numeric claims to result cells and the reviewer inspects the draft and methods.'],
      ['Deliver', 'FastAPI returns findings, evidence, steps and limitations to the React interface.'],
    ],
    sections: [
      ['Query and review checks', ['Every reported number links to a result cell. A reviewer checks whether the queries and data support the interpretation and can request another check.', 'The app validates each parsed query before sending it to a read-only MySQL session. Python runs in an isolated container. Each request allows up to 12 model calls, four SQL attempts and four Python runs within 75 seconds.']],
      ['Evaluation', ['The first run passed 47 of 48 Classicmodels tests. The remaining case passed on a targeted rerun with a different SQL model. The current suite contains 50 cases on one sample database.']],
    ],
    sources: [
      source(analyst, 'evals/README.md', 'Evaluation protocol and historical baseline'),
      source(analyst, 'backend/app/orchestration/workflow.py', 'Orchestrator, budgets and grounding'),
      source(analyst, 'scripts/demo.sql', 'Synthetic revenue-decomposition fixture'),
      source(analyst, 'docs/demo.mp4', 'Original walkthrough video'),
    ],
  },
  {
    slug: 'vehicle-insurance-interest', title: 'Vehicle Insurance Interest Prediction', repo: insurance, categories: ['analytics', 'ml', 'engineering'],
    stack: ['CatBoost', 'SMOTEENN', 'FastAPI', 'Docker', 'AWS'], accent: 'blue',
    summary: 'Trained a CatBoost model to rank customers by likelihood of expressing interest in a vehicle insurance offer.',
    result: '0.857 test ROC-AUC and 0.438 F1 in the CatBoost notebook experiment',
    metrics: [
      { value: '0.857', label: 'Test ROC-AUC', detail: 'CatBoost notebook holdout' },
      { value: '0.438', label: 'Test F1', detail: 'Same holdout, default decision threshold' },
      { value: '95,278', label: 'Held-out rows', detail: 'Notebook split of 381,109 records' },
    ],
    flow: [
      ['Ingest & validate', 'Read CSV or MongoDB input and enforce the schema and feature contract.'],
      ['Train', 'Split the data, fit preprocessing and apply SMOTEENN on training rows before CatBoost.'],
      ['Select & compare', 'Choose the threshold for validation F1 and compare candidate and incumbent on common test rows.'],
      ['Package', 'Version the preprocessing, model and threshold together in an artifact.'],
      ['Deploy & serve', 'GitHub Actions uses OIDC, ECR, S3 and Systems Manager to deliver a FastAPI container on EC2.'],
    ],
    sections: [
      ['What the model predicts', ['The dataset records whether a customer expressed interest in an offer. A campaign would need purchase and outreach cost data to assess whether the ranking improves sales.']],
      ['Evaluation and model release', ['At the default threshold, the notebook recorded 28.9% precision and 90.8% recall on 95,278 held-out rows. That threshold caught most positive responses and flagged 26,128 customers who showed no interest.', 'The release pipeline uses a separate 60/20/20 split and chooses the threshold by validation F1. A candidate needs at least 0.60 validation ROC-AUC and a 0.02 test F1 improvement over the approved model.']],
      ['Deployment', ['FastAPI loads the saved preprocessing, CatBoost model and threshold together. GitHub Actions deploys commit-tagged images to AWS with short-lived credentials.', 'The public demo uses HTTP. Use sample data only.']],
    ],
    sources: [
      source(insurance, 'README.md', 'Lifecycle, quality gates and design trade-offs'),
      source(insurance, 'notebook/experiment.ipynb', 'CatBoost holdout results and confusion matrix'),
      source(insurance, 'src/components/model_evaluation.py', 'Candidate comparison implementation'),
      source(insurance, '.github/workflows/deploy-aws.yml', 'AWS delivery workflow'),
    ],
  },
]

export const additionalCaseStudies: Project[] = [
  {
    slug: 'privacyguard', title: 'PrivacyGuard', repo: privacy, categories: ['ai', 'ml'],
    stack: ['Qwen3-4B', 'QLoRA', 'vLLM', 'Modal', 'Streamlit'], accent: 'blue',
    summary: 'Fine-tune a language model to identify and redact personal information, then measure leakage and generalization.',
    result: '95.4% entity F1 on the in-domain OpenPII benchmark',
    media: [
      { file: 'privacyguard-ui.png', label: 'Streamlit walkthrough · local model run', alt: 'PrivacyGuard’s Streamlit interface with eight detected entities and a side-by-side redaction from a local run on synthetic support text.',
        video: { file: 'privacyguard-demo.mp4', transcript: '/work/privacyguard/#privacy-output' } },
      { file: 'privacyguard-results.png', label: 'Published OpenPII evaluation', alt: 'Published benchmark chart comparing base and fine-tuned Qwen3-4B on precision, recall, F1, and F2.' },
    ],
    metrics: [
      { value: '95.4%', label: 'OpenPII entity F1', detail: '67.1% base-model F1' },
      { value: '4.9%', label: 'OpenPII PII leakage', detail: '37.2% base-model leakage' },
      { value: '81.5%', label: 'Nemotron F1', detail: '85.6% on the Gretel external benchmark' },
    ],
    flow: [
      ['Prepare', 'Split English OpenPII records into instruction-format training, validation and test sets.'],
      ['Fine-tune', 'Train a QLoRA adapter for Qwen3-4B on a Modal L4 GPU.'],
      ['Benchmark', 'Compare the base and adapted models on held-out OpenPII, Gretel and Nemotron samples.'],
      ['Serve', 'Run vLLM inference on Modal and parse entity and redacted-text fields for the demo.'],
    ],
    sections: [
      ['Training and evaluation', ['The model card reports 25,000 OpenPII training examples, 2,000 validation examples and a fixed test set of 3,000. The evaluation measures how often the model misses personal information, redacts too much or returns invalid JSON.']],
      ['Improvement varies by benchmark', ['Entity F1 rose from 84.8% to 85.6% on Gretel and from 75.9% to 81.5% on Nemotron. The model was weaker on cities, states and ZIP codes.']],
      ['Limitations', ['The evaluation covers English. The fine-tuned model still missed personal information on OpenPII, with 4.9% leakage.']],
    ],
    sources: [
      { label: 'Hugging Face model card', url: 'https://huggingface.co/rohitkmr8527/privacyguard-qwen3-4b-qlora' },
      source(privacy, 'README.md', 'OpenPII results and limitations'),
      source(privacy, 'results/external/external_benchmark_metrics.json', 'External benchmark artifacts'),
      source(privacy, 'docs/architecture_diagrams.md', 'Training, evaluation and inference architecture'),
      source(privacy, 'app/streamlit_app.py', 'Streamlit inference interface'),
    ],
  },
  {
    slug: 'videorag', title: 'VideoRAG', repo: video, categories: ['ai', 'engineering'],
    stack: ['BGE', 'BM25', 'Qdrant', 'FastAPI', 'Streamlit'], accent: 'green',
    summary: 'Built a YouTube Q&A tool that links answers to transcript timestamps and declines questions the transcript cannot support.',
    result: '91% timestamp citation hit rate in the full benchmark',
    media: [{ file: 'videorag-replay.png', label: 'Streamlit walkthrough · recorded benchmark replay', alt: 'VideoRAG’s Streamlit interface showing a recorded explanation of clustering and classification and its citation at 12:36.',
      video: { file: 'videorag-demo.mp4', transcript: '/work/videorag/#video-replay-text' } }],
    metrics: [
      { value: '91%', label: 'Timestamp citation hit rate', detail: '121 hits from 133 citations' },
      { value: '95%', label: 'Abstention accuracy', detail: '19 of 20 unsupported questions' },
      { value: '120', label: 'Questions evaluated', detail: '10 technical videos, independently judged' },
    ],
    flow: [
      ['Index', 'Segment the transcript into timestamped chunks and persist the index.'],
      ['Plan & retrieve', 'Plan the request, combine BGE and BM25 rankings with reciprocal rank fusion, then rerank.'],
      ['Grade & correct', 'Check evidence strength and allow a bounded corrective retrieval attempt.'],
      ['Answer & cite', 'Generate against evidence IDs, resolve timestamps deterministically or abstain.'],
      ['Observe', 'Log retrieval scores, evidence grades, retries, grounding results and timing as JSONL traces.'],
    ],
    sections: [
      ['Retrieval accuracy and speed', ['The zero-LLM ablation uses 100 answerable questions. The cross-encoder improves Recall@1 from 80% for hybrid retrieval to 88% while increasing median retrieval latency from 41.2 ms to 240.1 ms.', 'The separate end-to-end benchmark reports 87% Recall@1 and 7.30 seconds median request latency. Its timestamp metric checks citations against independently selected transcript windows.']],
      ['Handling insufficient evidence', ['The system can retry retrieval once and regenerate an answer once. The benchmark contained no cases that tested whether a retrieval retry could recover a missing answer.', 'The benchmark covers ten technical videos. Subtitle quality and missing visual context limit what the tool can answer.']],
    ],
    sources: [
      source(video, 'docs/ARCHITECTURE.md', 'Retrieval, grounding and application architecture'),
      source(video, 'evaluation/results/evaluation_report.md', 'Independent end-to-end benchmark'),
      source(video, 'evaluation/results/ablation_report.md', 'Retrieval ablation'),
      source(video, 'evaluation/results/raw_results.jsonl', 'Recorded answers and timestamp citations'),
    ],
  },
]

export const caseStudies = [...selectedProjects, ...additionalCaseStudies]

export type SupportingProject = {
  title: string; repo: string; categories: Category[]; stack: string[]; summary: string; result: string
}

export const supporting: SupportingProject[] = [
  { title: 'Credit Card Fraud Detection', repo: 'Credit-Card-Fraud-Detection', categories: ['analytics', 'ml'], stack: ['SQLite', 'Python', 'scikit-learn'], summary: 'Compare decision thresholds to understand the trade-off between false alerts and missed fraud.', result: 'On 23,249 held-out transactions, false alerts fell from 543 to 17 and missed frauds rose from 3 to 10' },
  { title: 'Customer Shopping Behavior', repo: 'customer-shopping-behavior-analysis', categories: ['analytics'], stack: ['Python', 'MySQL', 'Power BI'], summary: 'Analyzed revenue, loyalty and repeat purchasing by customer segment.', result: 'Segmented 3,900 transactions and built a Power BI report on loyalty and product performance' },
  { title: 'Sentiment Analysis on Azure', repo: 'sentiment-analysis', categories: ['ml', 'engineering'], stack: ['DVC', 'MLflow', 'FastAPI', 'Azure'], summary: 'Trained a TF-IDF sentiment classifier, tracked experiments in MLflow and built an Azure deployment pipeline.', result: '0.902 ROC-AUC and 82.1% accuracy on the documented holdout' },
]

