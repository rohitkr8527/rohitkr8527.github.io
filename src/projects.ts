export const categories = {
  ai: 'AI & Generative AI',
  ml: 'Machine Learning & Data Science',
  analytics: 'Data & Business Analytics',
  engineering: 'Engineering & MLOps',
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

export const flagship: Project[] = [
  {
    slug: 'ai-data-analyst', title: 'Multi-Agent AI Data Analyst', repo: analyst, categories: ['ai', 'analytics', 'engineering'],
    stack: ['FastAPI', 'MySQL', 'Python', 'Docker', 'React'], accent: 'green',
    summary: 'Ask a business question in plain language and follow the evidence from read-only SQL through analysis and independent review.',
    result: 'AST-validated SQL, Docker-isolated analysis, and evidence-reviewed answers',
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
      ['From lookup to investigation', ['A lookup can often be answered with one result table. A revenue decline requires a different workflow: verify the premise, retrieve comparable slices, then test plausible drivers such as a price change or a shift in the products sold.', 'The planner, SQL analyst, Python analyst and evidence reviewer have scoped responsibilities. The direct table path returns a compact result, while the investigation path can iterate through new evidence and revise the interpretation.']],
      ['Keeping the output grounded', ['The orchestrator resolves numeric references against actual result cells before publishing a finding. The reviewer checks whether the cited data and SQL or Python methods support the interpretation, and can request a feasible follow-up check.', 'The read-only transaction, AST validation, isolated Python worker and request budgets constrain each stage. A request allows up to 12 model calls, four SQL attempts and four sandbox runs, with a 75-second wall-clock deadline. The workflow can return partial evidence with limitations when a dependency or budget interrupts it.']],
      ['Reading the evaluation', ['The Classicmodels suite grades against live reference SQL and checks database invariants. Its current inventory includes 50 cases. The report records an initial 47/48 sweep and a successful targeted rerun of the remaining case after changing the SQL analyst model.', 'The reference tests cover one database and fixture-specific questions. Multi-step analysis depends on catalog quality and available evidence. A wider evaluation across business schemas would test how well the approach transfers.']],
    ],
    sources: [
      source(analyst, 'evals/README.md', 'Evaluation protocol and historical baseline'),
      source(analyst, 'backend/app/orchestration/workflow.py', 'Orchestrator, budgets and grounding'),
      source(analyst, 'scripts/demo.sql', 'Synthetic revenue-decomposition fixture'),
      source(analyst, 'docs/demo.mp4', 'Original walkthrough video'),
    ],
  },
  {
    slug: 'b2b-growth-funnel', title: 'B2B Growth Funnel & Marketing Analytics', repo: growth, categories: ['analytics'],
    stack: ['MySQL', 'Python', 'pandas', 'Power BI', 'DAX'], accent: 'sand',
    summary: 'Follow acquired leads through qualification and purchase to find where conversion drops and which channels contribute revenue.',
    result: 'Flagged a 49.3% sales qualification rate and found 78% of revenue in Referral and Email',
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
      ['Where the funnel loses momentum', ['Sales and marketing need to see which qualified leads progress, how long the handoff takes, and which campaigns are expensive relative to the revenue attributed to them.', 'The case study flags the MQL-to-SQL handoff as a qualification bottleneck. The dashboard shows 147 of 298 MQLs reaching sales qualification and an average lead-to-customer cycle of 41.2 days. Comparing stage volumes alongside velocity helps distinguish a slow handoff from consistently poor progression.']],
      ['Which channels merit a closer look?', ['Referral accounts for about 52% of attributed revenue from 83 of 500 leads. Referral and Email together account for about 78% of revenue using rounded dashboard totals. Referral leads channel conversion at 25.30%, followed by Email at 12.61%. The campaign detail helps isolate where Google Ads spending merits review.', 'The Power BI report provides campaign, segment and cohort views alongside the executive summary. It supports questions such as whether a strong channel result holds across regions or acquisition months.']],
      ['Decisions to test', ['Review the marketing-to-sales qualification criteria, test spending changes across channels, and monitor customer conversion and acquisition cost by cohort. The channel assignment and sample size limit what the analysis can say about multi-touch attribution or causal lift.', 'The figures describe the repository dataset. The recommendations are proposed actions, with outcomes to be measured prospectively.']],
    ],
    sources: [
      source(growth, 'README.md', 'Dataset, KPI definitions and recommendations'),
      source(growth, 'sql/03_funnel_analysis.sql', 'Funnel analysis queries'),
      source(growth, 'sql/06_trend_cohort_analysis.sql', 'Trend and cohort queries'),
      { label: 'Original Power BI screenshots', url: repoUrl(growth) + '/tree/main/powerbi/screenshots' },
    ],
  },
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
      ['Redaction has two kinds of error', ['Missed entities leave personal information exposed. Over-redaction can remove details downstream readers need. The evaluation tracks entity-level precision and recall, leakage, over-redaction and JSON validity.', 'The published adapter card reports 25,000 OpenPII training examples, 2,000 validation examples, and a frozen 3,000-sample test set. The model returns typed entity spans for deterministic redaction.']],
      ['Improvement varies by benchmark', ['The largest gains appear on held-out OpenPII. The external datasets show smaller gains and lower absolute F1. The Gretel comparison moves from 84.8% to 85.6%, while Nemotron moves from 75.9% to 81.5%.', 'The evaluation reports weaker results for location entities such as city, state and ZIP code. Ambiguous context and formatting can make these harder to isolate.']],
      ['Limits of the inference setup', ['The reported residual leakage is 4.9% on OpenPII, and the evaluation is English-only. An appropriate next step is to validate against the intended source documents and add a verification or fallback stage for higher-risk inputs.', 'The released adapter, Modal inference configuration and Streamlit interface document how the model is delivered.']],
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
    summary: 'Turn a YouTube transcript into a question-answering system with jump-to-source citations and explicit abstention.',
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
      ['Find the moment that supports an answer', ['The user provides a YouTube video and can ask a question, jump to the cited moment, create notes, or generate learning activities. The pipeline retrieves transcript chunks so it can keep context focused and tie each answer to the source.']],
      ['Retrieval quality has a cost', ['The zero-LLM ablation uses 100 answerable questions. The cross-encoder improves Recall@1 from 80% for hybrid retrieval to 88% while increasing median retrieval latency from 41.2 ms to 240.1 ms.', 'The separate end-to-end benchmark reports 87% Recall@1 and 7.30 seconds median request latency. Its timestamp metric checks citations against independently selected transcript windows.']],
      ['Handling insufficient evidence', ['The system can abstain when retrieved text does not support an answer. It bounds correction and answer regeneration to one attempt each. The committed full run had no corrective recovery opportunities, so it does not quantify recovery effectiveness.', 'The benchmark covers ten technical videos. Transcript availability, subtitle quality and missing visual context limit what the system can answer.']],
    ],
    sources: [
      source(video, 'docs/ARCHITECTURE.md', 'Retrieval, grounding and application architecture'),
      source(video, 'evaluation/results/evaluation_report.md', 'Independent end-to-end benchmark'),
      source(video, 'evaluation/results/ablation_report.md', 'Retrieval ablation'),
      source(video, 'evaluation/results/raw_results.jsonl', 'Recorded answers and timestamp citations'),
    ],
  },
  {
    slug: 'vehicle-insurance-interest', title: 'Vehicle Insurance Interest Prediction', repo: insurance, categories: ['ml', 'engineering'],
    stack: ['CatBoost', 'SMOTEENN', 'FastAPI', 'Docker', 'AWS'], accent: 'blue',
    summary: 'Train, evaluate, promote and deploy a classifier for whether a customer is interested in a vehicle insurance offer.',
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
      ['An interest prediction workflow', ['The target is the dataset’s Response field, which represents interest in an insurance offer. A repeatable pipeline validates input features, separates model selection from final scoring, and serves predictions in a typed API and browser form.']],
      ['What gets promoted', ['The exploratory notebook’s CatBoost holdout has 95,278 rows. At its default classification threshold, it achieved 0.857 ROC-AUC, 0.438 F1, 28.9% precision and 90.8% recall. The high recall came with 26,128 false positives, a meaningful cost for an outbound team.', 'The deployed pipeline has its own 60/20/20 split and chooses the threshold by validation F1. Promotion requires validation ROC-AUC of at least 0.60 and a test F1 gain of at least 0.02 over the approved model. Each pipeline run writes separate evaluation metrics to a JSON artifact.']],
      ['From artifact to API', ['The serving artifact bundles preprocessing, CatBoost and the selected threshold. Separate liveness and readiness endpoints distinguish an available process from a loaded model. The deployment workflow uses short-lived AWS credentials and commit-tagged images.', 'The published demonstration uses HTTP. The repository roadmap calls for TLS, access controls, drift monitoring and rollback automation before broader production use.']],
    ],
    sources: [
      source(insurance, 'README.md', 'Lifecycle, quality gates and design trade-offs'),
      source(insurance, 'notebook/experiment.ipynb', 'CatBoost holdout results and confusion matrix'),
      source(insurance, 'src/components/model_evaluation.py', 'Candidate comparison implementation'),
      source(insurance, '.github/workflows/deploy-aws.yml', 'AWS delivery workflow'),
    ],
  },
  {
    slug: 'vendor-performance', title: 'Vendor Performance & Inventory Analytics', repo: vendor, categories: ['analytics', 'ml'],
    stack: ['SQLite', 'Python', 'pandas', 'SciPy', 'Power BI'], accent: 'sand',
    summary: 'Analyze retail purchasing, sales and inventory records to surface supplier concentration, margin and stock exposure.',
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
      ['Supplier exposure and stock decisions', ['A supplier accounting for a large share of spend merits a continuity plan. Procurement also needs to distinguish brands with low sell-through and high capital exposure from brands that could justify a focused promotion.', 'The dataset reports $452.06M in sales and $321.90M in procurement spend. The top-10 vendor share is 65.33%, supporting a targeted review of sourcing dependencies.']],
      ['How profit and inventory are estimated', ['Estimated gross profit is $138.47M and weighted gross margin is 30.66% on the reported cost-matched sales. Estimated cost of goods sold uses weighted purchase cost at the vendor–brand level, so these are analytical estimates.', 'The $79.70M ending inventory figure applies retail prices to the ending stock snapshot. It describes retail-value exposure and cannot substitute for acquisition cost or realizable value.']],
      ['Statistical checks and follow-up', ['The notebooks compare vendor-tier margins with confidence intervals and hypothesis testing. The order-tier analysis identifies a relationship between purchase volume and unit cost. Product mix or vendor composition could contribute to that pattern.', 'Prioritize supplier contingency planning, inventory review for high-value slow movers, and small promotion tests on high-margin brands. The repository findings inform these decisions, with impact to be measured after implementation.']],
    ],
    sources: [
      source(vendor, 'README.md', 'KPI definitions, assumptions and decision summary'),
      source(vendor, 'data/DATA_CARD.md', 'Input datasets and coverage'),
      source(vendor, 'notebooks/02_vendor_performance_and_business_analytics.ipynb', 'Statistical analysis notebook'),
      source(vendor, 'dashboard/vendor_performance.pbix', 'Power BI report file'),
    ],
  },
]

export type SupportingProject = {
  title: string; repo: string; categories: Category[]; stack: string[]; summary: string; result: string
}

export const supporting: SupportingProject[] = [
  { title: 'Sentiment Analysis on Azure', repo: 'sentiment-analysis', categories: ['ml', 'engineering'], stack: ['DVC', 'MLflow', 'FastAPI', 'Azure'], summary: 'A versioned TF-IDF classification pipeline with experiment tracking, model quality gates, Docker and Azure App Service delivery.', result: '0.902 ROC-AUC and 82.1% accuracy on the documented holdout' },
  { title: 'Uber Ride Data Analysis', repo: 'uber-ride-data-analysis', categories: ['analytics'], stack: ['SQL', 'Power BI'], summary: 'A ride-hailing analysis of demand by hour, cancellations, revenue contribution and service performance.', result: 'Found rush-hour demand peaks and more rider than driver cancellations in the data' },
  { title: 'HOMO–LUMO Gap Prediction', repo: 'HOMO---LUMO-Gap-Prediction', categories: ['ml'], stack: ['Graph neural networks', 'Δ-learning'], summary: 'Connected my chemical science studies with graph neural networks by learning a correction to lower-cost molecular simulations.', result: '0.0127 eV MAE on 1,000 held-out molecular graphs in the notebook' },
  { title: 'Customer Shopping Behavior', repo: 'customer-shopping-behavior-analysis', categories: ['analytics'], stack: ['Python', 'MySQL', 'Power BI'], summary: 'Use transaction data to study revenue by segment, customer loyalty and repeat purchasing.', result: 'Segmented 3,900 transactions and built a Power BI report on loyalty and product performance' },
  { title: 'Bank Marketing Classification', repo: 'bank_marketing_classification', categories: ['ml', 'analytics'], stack: ['Python', 'Kaggle'], summary: 'A Kaggle Playground solution for the binary problem of predicting term deposit subscription.', result: '0.9658 ROC-AUC on the notebook’s train/test split' },
  { title: 'ML Models from Scratch', repo: 'ml-models-from-scratch', categories: ['ml'], stack: ['Python', 'NumPy'], summary: 'Reference implementations for linear and logistic regression, regularized regression and softmax classification.', result: 'Implemented regression, classification, and regularization without estimator APIs' },
  { title: 'Cyber Threat Classification', repo: 'Cyber-Threat-Classification', categories: ['ai', 'ml'], stack: ['Transformers', 'DistilBERT'], summary: 'A small defensive text-classification experiment comparing transformer models for threat-severity labels.', result: 'Compared four transformer models on threat-severity classification' },
]

