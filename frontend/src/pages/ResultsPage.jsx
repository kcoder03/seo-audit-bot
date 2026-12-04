import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Clock,
  Download,
  ExternalLink,
  Gauge,
  Globe,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import ScoreRing from '../components/ScoreRing';
import SerpPreviewCard from '../components/SerpPreviewCard';
import { getMockScanById } from '../services/mockScanService';
import { SEVERITY_BADGE, STATUS_BADGE } from '../utils/checkBadges';

const STATUS_FILTERS = [
  { id: 'all', label: 'All Checks' },
  { id: 'fail', label: 'Critical / Fail' },
  { id: 'warning', label: 'Warnings' },
  { id: 'pass', label: 'Passed' },
];

function formatDuration(ms) {
  if (!ms) return '—';
  return `${(ms / 1000).toFixed(1)}s`;
}

function formatDate(isoString) {
  if (!isoString) return '—';
  return new Date(isoString).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function ResultsPage() {
  const { scanId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const scan = location.state?.scan || getMockScanById(scanId);

  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [downloadNotice, setDownloadNotice] = useState('');

  if (!scan) {
    return (
      <section className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <AlertCircle className="mx-auto h-10 w-10 text-amber-500" />
        <h1 className="mt-4 text-xl font-bold text-slate-900">Report Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          No scan results found for{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5">{scanId}</code>.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Start New Audit
        </Link>
      </section>
    );
  }

  if (scan.status === 'failed') {
    return (
      <section className="mx-auto max-w-xl rounded-2xl border border-rose-200 bg-white p-8 shadow-xs">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-rose-600" />
          <div>
            <span className="rounded bg-rose-100 px-2 py-0.5 text-xs font-semibold text-rose-700">
              {scan.error?.code || 'SCAN_FAILED'}
            </span>
            <h1 className="mt-2 text-xl font-bold text-slate-900">{scan.domain}</h1>
            <p className="mt-2 text-sm text-slate-700">
              {scan.error?.message || 'This site could not be audited.'}
            </p>
            {scan.error?.suggestion && (
              <p className="mt-1 text-xs text-slate-500">{scan.error.suggestion}</p>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate(`/scanning/${scan.scan_id}`, { state: { scan } })}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                <RefreshCw className="h-4 w-4" />
                Retry Scan
              </button>
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const categories = ['All', ...new Set(scan.checks.map((c) => c.category))];

  const filteredChecks = [...scan.checks]
    .sort((a, b) => a.impact_rank - b.impact_rank)
    .filter((check) => {
      const matchesStatus = statusFilter === 'all' || check.status === statusFilter;
      const matchesCategory = categoryFilter === 'All' || check.category === categoryFilter;
      return matchesStatus && matchesCategory;
    });

  const handleDownloadReport = () => {
    const blob = new Blob([JSON.stringify(scan, null, 2)], { type: 'application/json' });
    const downloadUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = downloadUrl;
    anchor.download = `${scan.domain}-seo-audit.json`;
    anchor.click();
    URL.revokeObjectURL(downloadUrl);

    setDownloadNotice('Downloaded mock JSON report (signed PDF downloads arrive in Phase 07).');
    setTimeout(() => setDownloadNotice(''), 4000);
  };

  const cwv = scan.performance?.core_web_vitals;

  return (
    <div className="space-y-6">
      {/* Report Header Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">
                <Globe className="h-3.5 w-3.5" />
                {scan.fetch_method === 'headless_browser'
                  ? 'Headless Browser (JS Rendered)'
                  : 'HTTP Fetch'}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                {formatDuration(scan.duration_ms)} · {formatDate(scan.created_at)}
              </span>
            </div>

            <h1 className="mt-2 truncate text-2xl font-extrabold text-slate-900">
              {scan.domain}
            </h1>
            <a
              href={scan.url}
              target="_blank"
              rel="noreferrer"
              className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline"
            >
              {scan.url}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate(`/scanning/${scan.scan_id}`, { state: { scan } })}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw className="h-4 w-4" />
              Re-scan
            </button>

            <button
              type="button"
              onClick={handleDownloadReport}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <Download className="h-4 w-4" />
              Download Report
            </button>
          </div>
        </div>

        {downloadNotice && (
          <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
            {downloadNotice}
          </p>
        )}
      </section>

      {/* Score Overview + Performance Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Score Ring & Issue Counts */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <ScoreRing score={scan.overall_score} gradeLabel={scan.grade_label} />

            <div className="w-full flex-1 space-y-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Audit Summary</h2>
                <p className="text-xs text-slate-500">
                  Evaluated {scan.summary.total_checks} core checks. Click a card to filter below.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setStatusFilter(statusFilter === 'fail' ? 'all' : 'fail')}
                  className={`rounded-xl border p-3 text-left transition-colors ${
                    statusFilter === 'fail'
                      ? 'border-rose-400 bg-rose-50'
                      : 'border-rose-200 bg-rose-50/50 hover:bg-rose-50'
                  }`}
                >
                  <span className="block text-xs font-semibold text-rose-700">Critical</span>
                  <span className="mt-1 block text-2xl font-extrabold tabular-nums text-rose-900">
                    {scan.summary.critical}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setStatusFilter(statusFilter === 'warning' ? 'all' : 'warning')}
                  className={`rounded-xl border p-3 text-left transition-colors ${
                    statusFilter === 'warning'
                      ? 'border-amber-400 bg-amber-50'
                      : 'border-amber-200 bg-amber-50/50 hover:bg-amber-50'
                  }`}
                >
                  <span className="block text-xs font-semibold text-amber-700">Warnings</span>
                  <span className="mt-1 block text-2xl font-extrabold tabular-nums text-amber-900">
                    {scan.summary.warnings}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setStatusFilter(statusFilter === 'pass' ? 'all' : 'pass')}
                  className={`rounded-xl border p-3 text-left transition-colors ${
                    statusFilter === 'pass'
                      ? 'border-emerald-400 bg-emerald-50'
                      : 'border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50'
                  }`}
                >
                  <span className="block text-xs font-semibold text-emerald-700">Passed</span>
                  <span className="mt-1 block text-2xl font-extrabold tabular-nums text-emerald-900">
                    {scan.summary.passed}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Right: Speed & Core Web Vitals */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gauge className="h-5 w-5 text-indigo-600" />
              <h2 className="text-base font-bold text-slate-900">Speed &amp; Core Web Vitals</h2>
            </div>
            {cwv?.assessment && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                  cwv.assessment === 'pass'
                    ? 'bg-emerald-100 text-emerald-800'
                    : cwv.assessment === 'needs_improvement'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-rose-100 text-rose-800'
                }`}
              >
                {cwv.assessment.replace('_', ' ')}
              </span>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-50 p-3">
              <span className="text-xs font-medium text-slate-500">Mobile Speed</span>
              <p className="mt-1 text-2xl font-extrabold tabular-nums text-slate-900">
                {scan.performance?.mobile_score ?? '—'}
                <span className="text-xs font-normal text-slate-400"> / 100</span>
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <span className="text-xs font-medium text-slate-500">Desktop Speed</span>
              <p className="mt-1 text-2xl font-extrabold tabular-nums text-slate-900">
                {scan.performance?.desktop_score ?? '—'}
                <span className="text-xs font-normal text-slate-400"> / 100</span>
              </p>
            </div>
          </div>

          {cwv && (
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg border border-slate-100 p-2">
                <span className="block text-[11px] font-medium text-slate-500">LCP</span>
                <span className="text-sm font-bold text-slate-900">{cwv.lcp}</span>
              </div>
              <div className="rounded-lg border border-slate-100 p-2">
                <span className="block text-[11px] font-medium text-slate-500">INP</span>
                <span className="text-sm font-bold text-slate-900">{cwv.inp}</span>
              </div>
              <div className="rounded-lg border border-slate-100 p-2">
                <span className="block text-[11px] font-medium text-slate-500">CLS</span>
                <span className="text-sm font-bold text-slate-900">{cwv.cls}</span>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Before / After Google SERP Snippet Preview */}
      <SerpPreviewCard serpPreview={scan.serp_preview} />

      {/* Priority-Sorted Issues & Checks */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Prioritized SEO Checks ({filteredChecks.length})
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Sorted by Gemini impact rank. Open any check to view evidence and copy-paste fixes.
            </p>
          </div>

          {/* Status filter pills */}
          <div className="flex flex-wrap gap-1.5">
            {STATUS_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setStatusFilter(filter.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  statusFilter === filter.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setCategoryFilter(category)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                categoryFilter === category
                  ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Check rows */}
        <div className="mt-5 space-y-3">
          {filteredChecks.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
              No checks match the selected filters.
            </div>
          ) : (
            filteredChecks.map((check) => {
              const badge = STATUS_BADGE[check.status] || STATUS_BADGE.warning;
              const StatusIcon = badge.icon;
              const hasActionableFix =
                Boolean(check.ai_fix?.ready_to_paste_code) ||
                (check.ai_fix?.image_fixes?.length ?? 0) > 0;

              return (
                <Link
                  key={check.id}
                  to={`/results/${scan.scan_id}/issue/${check.id}`}
                  state={{ scan, check }}
                  className="group flex flex-col gap-3 rounded-xl border border-slate-200 p-4 transition-all hover:border-indigo-300 hover:bg-indigo-50/20 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold tabular-nums text-slate-400">
                        #{check.impact_rank}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badge.className}`}
                      >
                        <StatusIcon className="h-3.5 w-3.5" />
                        {badge.label}
                      </span>
                      {check.severity !== 'none' && (
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-semibold uppercase ${
                            SEVERITY_BADGE[check.severity] || SEVERITY_BADGE.low
                          }`}
                        >
                          {check.severity} impact
                        </span>
                      )}
                      <span className="text-xs font-medium text-slate-500">{check.category}</span>
                      {hasActionableFix && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                          <Sparkles className="h-3 w-3" />
                          AI Fix Ready
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 text-sm font-bold text-slate-900 group-hover:text-indigo-700">
                      {check.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{check.evidence}</p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
