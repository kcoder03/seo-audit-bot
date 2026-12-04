import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  AlertCircle,
  Globe,
  Sparkles,
  Gauge,
  Code2,
  CheckCircle2,
} from 'lucide-react';
import { SAMPLE_URLS } from '../data/mockScans';
import { startMockScan, validateAndNormalizeUrl } from '../services/mockScanService';

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: Globe,
    title: 'Reads any website stack',
    description:
      'Smart page reader handles plain HTML, WordPress, legacy Java/JSP, and JS-heavy React SPAs.',
  },
  {
    step: '02',
    icon: Gauge,
    title: 'Runs 10 core SEO checks',
    description:
      'Audits titles, meta descriptions, headings, alt text, broken links, crawl rules, schema, and Core Web Vitals.',
  },
  {
    step: '03',
    icon: Sparkles,
    title: 'Explains & writes fixes with Gemini',
    description:
      'Plain-English impact ranking, Before/After Google SERP preview, copy-paste code, and AI image alt text.',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [urlInput, setUrlInput] = useState('');
  const [error, setError] = useState('');

  const runAudit = (rawUrl) => {
    const validation = validateAndNormalizeUrl(rawUrl);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setError('');
    const scan = startMockScan(validation.normalizedUrl);
    navigate(`/scanning/${scan.scan_id}`, {
      state: { scan },
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    runAudit(urlInput);
  };

  const handleSampleClick = (sampleUrl) => {
    setUrlInput(sampleUrl);
    setError('');
    runAudit(sampleUrl);
  };

  return (
    <div className="space-y-12 py-4 sm:py-8">
      {/* Hero + URL Scanner Card */}
      <section className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
          <Sparkles className="h-3.5 w-3.5" />
          10 Essential Checks + 3 Gemini AI Fix Generators
        </div>

        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Fix your site&apos;s SEO with clear, AI-written code—not guesswork.
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
          Paste any public URL to get a 0–100 audit score, plain-English explanations ranked by
          impact, and ready-to-paste HTML &amp; JSON-LD fixes.
        </p>

        {/* URL Input Form */}
        <form onSubmit={handleSubmit} noValidate className="mt-8">
          <div
            className={`flex flex-col gap-2 rounded-2xl border bg-white p-2 shadow-sm transition-colors sm:flex-row sm:items-center ${
              error
                ? 'border-rose-400 ring-2 ring-rose-100'
                : 'border-slate-300 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100'
            }`}
          >
            <div className="flex flex-1 items-center gap-2.5 px-3 py-2">
              <Globe className="h-5 w-5 shrink-0 text-slate-400" />
              <label htmlFor="audit-url-input" className="sr-only">
                Website URL
              </label>
              <input
                id="audit-url-input"
                type="url"
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  if (error) setError('');
                }}
                placeholder="https://yourwebsite.com"
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:px-6"
            >
              Analyze Site
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {error && (
            <p
              role="alert"
              className="mt-2.5 flex items-center justify-center gap-1.5 text-sm font-medium text-rose-600"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </p>
          )}
        </form>

        {/* Sample URL Quick Picks */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="font-medium text-slate-500">Try a sample:</span>
          {SAMPLE_URLS.map((sample) => (
            <button
              key={sample.url}
              type="button"
              onClick={() => handleSampleClick(sample.url)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 shadow-2xs transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
            >
              <span>{sample.label}</span>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
                {sample.tag}
              </span>
            </button>
          ))}
        </div>

        {/* Trust bullets */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            No paywalled scores
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Code2 className="h-3.5 w-3.5 text-indigo-600" />
            Copy-paste HTML &amp; JSON-LD fixes
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            Gemini Vision alt-text generator
          </span>
        </div>
      </section>

      {/* 3-Step Workflow Overview */}
      <section className="mx-auto max-w-5xl">
        <div className="grid gap-4 sm:grid-cols-3">
          {HOW_IT_WORKS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-bold tracking-wider text-slate-400">
                    STEP {item.step}
                  </span>
                </div>
                <h2 className="mt-4 text-base font-bold text-slate-900">{item.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
