import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Braces, CheckCircle2, Database, ListFilter } from 'lucide-react'
import type { ChartProps } from './charts'
import { ExternalLink, Eyebrow, Figure } from './ui'
import type { Media } from './projects'
import chartData from './chart-data.json'
import privacyRuns from './privacyguard-evidence.json'

const VisualChart = lazy(() => import('./charts'))
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 })
function formatValue(value: number, format: ChartProps['format']) {
  const display = number.format(value)
  if (format === 'money') return currency.format(value)
  if (format === 'thousands') return currency.format(value) + 'k'
  if (format === 'percent') return display + '%'
  return display
}

type ChartData = ChartProps & { title: string; note: string }

function Chart({ data }: { data: ChartData }) {
  const surface = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const element = surface.current
    if (!element || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: '160px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <figure className="chart">
    <h3>{data.title}</h3><p>{data.note}</p>
    <div className="chart-canvas" ref={surface}>
      {visible && <Suspense fallback={null}><VisualChart {...data} /></Suspense>}
    </div>
    <details className="chart-table"><summary>View data table</summary><table>
      <caption className="sr-only">{data.title}</caption>
      <thead><tr><th scope="col">Item</th>{data.series.map((series) => <th scope="col" key={series.label}>{series.label}</th>)}</tr></thead>
      <tbody>{data.labels.map((label, i) => <tr key={label}><th scope="row">{label}</th>
        {data.series.map((series) => <td key={series.label}>{formatValue(series.values[i]!, data.format)}</td>)}</tr>)}</tbody>
    </table></details>
  </figure>
}

function ChartViews({ charts }: { charts: ChartData[] }) {
  const [index, setIndex] = useState(0)
  return <><div className="filters compact-filters" role="group" aria-label="Chart views">{charts.map((item, i) =>
    <button key={item.title} aria-pressed={index === i} onClick={() => setIndex(i)}>{item.title}</button>)}</div>
    <Chart data={charts[index]!} /></>
}

function SourceTables({ tables }: { tables: { title: string; headers: string[]; rows: (string | number)[][] }[] }) {
  return <div className="source-tables">{tables.map(({ title, headers, rows }) =>
    <details className="chart-table" key={title}>
      <summary>{title} data</summary>
      <div className="table-scroll" tabIndex={0} role="region" aria-label={title}>
        <table><caption className="sr-only">{title}</caption><thead><tr>{headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead>
          <tbody>{rows.map(([name, ...values]) => <tr key={name}><th scope="row">{name}</th>{values.map((value, i) => <td key={headers[i + 1]}>{value}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </details>
  )}</div>
}

const revenue: ChartData = {
  title: 'Motorcycles ordered revenue', note: 'Classicmodels demo recording · quantity ordered × order-line price', format: 'money',
  labels: ['Oct 2004', 'Nov 2004', 'Dec 2004'], series: [{ label: 'Ordered revenue', values: [36693.59, 121934.33, 43068.72] }],
}

const stages = [
  { name: 'Plan', icon: ListFilter, title: 'Verify the decline before looking for drivers.', detail: 'Use November and December as the comparison windows. Take October as context and separate the change in orders, units, prices and product mix.' },
  { name: 'SQL', icon: Database, title: 'Aggregate comparable order-line revenue.', detail: 'The read-only gateway validates the query’s AST. Join orders, order details and products, filter the Motorcycles product line, and sum quantity × order-line price by month.' },
  { name: 'Python', icon: Braces, title: 'Compare volume, mix and price.', detail: 'The decomposition attributes −$78,982.01 to changes in units and product mix. Price contributed +$116.40, partly offsetting the decline. Together they reconcile to −$78,865.61.' },
  { name: 'Review', icon: CheckCircle2, title: 'Check the evidence behind the explanation.', detail: 'The published answer provides cited evidence for the totals and decomposition. Units fell from 1,403 to 484, and orders from 10 to 5. All motorcycle orders in the two months were shipped, which rules out a change in cancellation status as an explanation in this sample.' },
  { name: 'Interpret', icon: ArrowRight, title: 'Investigate why order volume dropped.', detail: 'Two customers placed a combined $51,978.84 in November motorcycle orders and placed none in December. Their change accounts for 65.91% of the net decline. November was also unusually strong relative to October. The dataset measures ordering changes and leaves customer motives unexplained.' },
]

export function AnalystReplay() {
  const [index, setIndex] = useState(0)
  const step = stages[index]!
  const reducedMotion = useReducedMotion()
  return <section className="case-module" id="replay" aria-labelledby="replay-heading">
    <Eyebrow>Recorded investigation · Classicmodels sample data</Eyebrow>
    <h2 id="replay-heading">Why did motorcycle revenue fall?</h2>
    <p>Follow an investigation from the recorded walkthrough. Each stage replays published evidence using precomputed results.</p>
    <div className="replay">
      <div className="replay-steps" role="group" aria-label="Investigation stage">{stages.map(({ name, icon: Icon }, i) =>
        <button key={name} onClick={() => setIndex(i)} aria-pressed={index === i}><Icon size={17} aria-hidden />{name}</button>)}</div>
      <div aria-live="polite">
        <motion.div key={step.name} initial={reducedMotion ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }} className="replay-description">
          <h3>{step.title}</h3><p>{step.detail}</p>
        </motion.div>
      </div>
      <Chart data={revenue} />
    </div>
  </section>
}

const growthCharts: ChartData[] = [
  { title: 'Funnel counts', note: 'Power BI Funnel & Velocity report · 147 of 298 MQLs progress to sales qualification.', format: 'count',
    labels: ['Leads', 'MQLs', 'SQLs', 'Customers'], series: [{ label: 'Volume', values: [500, 298, 147, 48] }] },
  { title: 'Channel revenue', note: 'Power BI Channel & Campaign report · rounded to the nearest thousand dollars.', format: 'thousands',
    labels: ['Referral', 'Email', 'Ads', 'Webinar', 'LinkedIn', 'Organic'], series: [{ label: 'Attributed revenue', values: [303, 155, 53, 48, 14, 12] }] },
  { title: 'Cohort conversion', note: 'Power BI Trends & Cohorts report · lead-to-customer conversion by acquisition month in 2025.', format: 'percent',
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], series: [{ label: 'Conversion', values: [13.68, 13.95, 9.72, 3.70, 6.67, 8.79] }] },
]

export function GrowthEvidence({ media }: { media: Media[] }) {
  return <section className="case-module" aria-labelledby="growth-evidence">
    <Eyebrow>Dataset results</Eyebrow><h2 id="growth-evidence">Follow the funnel.</h2>
    <ChartViews charts={growthCharts} />
    <h3 className="media-heading">Dashboard and data views</h3>
    <div className="media-grid">{media.map((item, i) => <Figure media={item} key={item.file} eager={i === 0} />)}</div>
    <SourceTables tables={chartData.growth} />
  </section>
}

const privacyCharts: ChartData[] = [
  { title: 'OpenPII metrics', note: 'Held-out in-domain benchmark. Lower leakage is better.', format: 'percent',
    labels: ['Precision', 'Recall', 'F1', 'Leakage'], series: [
      { label: 'Base Qwen3-4B', values: [72.1, 62.8, 67.1, 37.2] },
      { label: 'Fine-tuned', values: [95.6, 95.1, 95.4, 4.9] },
    ] },
  { title: 'F1 by dataset', note: 'OpenPII is in-domain. Gretel and Nemotron are external synthetic benchmarks.', format: 'percent',
    labels: ['OpenPII', 'Gretel', 'Nemotron'], series: [
      { label: 'Base Qwen3-4B', values: [67.1, 84.8, 75.9] },
      { label: 'Fine-tuned', values: [95.4, 85.6, 81.5] },
    ] },
]

export function PrivacyEvidence({ media }: { media: Media[] }) {
  return <>
    <section className="case-module" id="privacy-run" aria-labelledby="privacy-run-title">
      <Eyebrow>Recorded inference · Synthetic test inputs</Eyebrow>
      <h2 id="privacy-run-title">Inspect what the model redacts.</h2>
      <p>These outputs came from the released PrivacyGuard adapter running locally on a 4-bit Qwen3-4B base.</p>
      <div className="standalone-figure"><Figure media={media[0]!} /></div>
      <div className="source-tables" id="privacy-output">
        {[...privacyRuns].reverse().map(run => {
          const edge = run.label === 'edge'
          return <details className="inference-details" key={run.label} open={edge || undefined}>
            <summary>{edge ? 'Support ticket with a repeated name and an ambiguous address' : 'Short contact message'}</summary>
            <p>{edge ? 'The model redacted the address and preserved the identical product name and internal ticket ID. It missed the second occurrence of the person’s name.'
              : 'The model caught the name and phone number but missed the email address.'}</p>
            <div className="evidence-comparison">
              <div><h3>Input</h3><p>{run.text}</p></div>
              <div><h3>Redacted output</h3><p>{run.redacted}</p></div>
            </div>
            <h3>Model JSON</h3>
            <pre tabIndex={0} role="region" aria-label="Structured model response"><code>{JSON.stringify(run.response, null, 2)}</code></pre>
          </details>
        })}
      </div>
    </section>
    <section className="case-module" aria-labelledby="privacy-evidence">
      <Eyebrow>Model evaluation</Eyebrow><h2 id="privacy-evidence">Before and after fine-tuning.</h2>
      <ChartViews charts={privacyCharts} />
      <div className="standalone-figure"><Figure media={media[1]!} /></div>
    </section>
  </>
}

const benchmarkReplay = [
  {
    label: 'Cited answer',
    question: 'How does clustering differ conceptually from classification according to the video?',
    answer: 'Classification uses known classes and labeled training data to predict a label. Clustering has no labels or predefined classes: it looks for potential groups in the data based on its overall structure.',
    citation: { timestamp: '12:36', url: 'https://www.youtube.com/watch?v=E0Hmnixke2g&t=756s' },
  },
  {
    label: 'Insufficient evidence',
    question: 'How does the learning rate schedule in the Adam optimizer affect training stability compared to standard stochastic gradient descent for deep neural networks?',
    answer: 'I couldn’t find enough information in this video to answer that reliably.',
  },
]

export function VideoEvidence({ media }: { media: Media }) {
  const [index, setIndex] = useState(0)
  const result = benchmarkReplay[index]!
  return <>
    <section className="case-module" id="video-replay" aria-labelledby="video-replay-title">
      <Eyebrow>Recorded benchmark replay</Eyebrow><h2 id="video-replay-title">See what VideoRAG answers and when it abstains.</h2>
      <p>The walkthrough plays two answers from the published benchmark in the original Streamlit interface.</p>
      <div className="standalone-figure"><Figure media={media} /></div>
      <div className="replay" id="video-replay-text">
        <div className="filters compact-filters" role="group" aria-label="Recorded answers">
          {benchmarkReplay.map(({ label }, i) => <button key={label} aria-pressed={i === index} onClick={() => setIndex(i)}>{label}</button>)}
        </div>
        <div className="replay-description" aria-live="polite">
          <h3>{result.question}</h3><p>{result.answer}</p>
          {result.citation && <ExternalLink className="text-link" href={result.citation.url}>Watch the cited moment at {result.citation.timestamp} <ArrowRight size={15} aria-hidden /></ExternalLink>}
        </div>
      </div>
    </section>
    <section className="case-module" aria-labelledby="retrieval-evidence"><Eyebrow>Retrieval ablation</Eyebrow><h2 id="retrieval-evidence">Which retrieval stage earns its cost?</h2>
    <Chart data={{ title: 'Recall@1 by retrieval strategy', note: '100 answerable questions, zero LLM calls. The full pipeline benchmark reports 87% Recall@1.', format: 'percent',
      labels: ['Dense', 'BM25', 'Hybrid', 'Reranked'], series: [{ label: 'Recall@1', values: [80, 65, 80, 88] }] }} />
    </section>
  </>
}

export function VendorEvidence({ media }: { media: Media[] }) {
  return <section className="case-module" aria-labelledby="vendor-evidence"><Eyebrow>Executive summary · dataset results</Eyebrow><h2 id="vendor-evidence">Where procurement spend concentrates.</h2>
    <ChartViews charts={[
      { title: 'Share of procurement spend', note: 'Other vendors represent the remainder after the top 10.', format: 'percent',
        labels: ['Top 10', 'Other vendors'], series: [{ label: 'Share', values: [65.33, 34.67] }] },
      { title: 'Unit cost by order size', note: 'Mean and median unit purchase prices from the analysis notebook.', format: 'money',
        labels: ['Small', 'Medium', 'Large'], series: [
          { label: 'Mean', values: [39.07, 15.49, 10.78] }, { label: 'Median', values: [12.83, 10.20, 8.21] },
        ] },
    ]} />
    <div className="media-grid">{media.map((item) => <Figure media={item} key={item.file} />)}</div>
    <SourceTables tables={chartData.vendors} />
  </section>
}

