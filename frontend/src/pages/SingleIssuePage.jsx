import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Copy,
  FileSearch,
  Image as ImageIcon,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { getMockScanById } from '../services/mockScanService';
import { SEVERITY_BADGE, STATUS_BADGE } from '../utils/checkBadges';

function CopySnippetButton({ text, label = 'Copy Code' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-100 transition-colors hover:bg-slate-700"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? 'Copied!' : label}
    </button>
  );
}

export default function SingleIssuePage() {
  const { scanId, issueId } = useParams();
  const location = useLocation();

  const scan = location.state?.scan || getMockScanById(scanId);
  const sortedChecks = scan?.checks
    ? [...scan.checks].sort((a, b) => a.impact_rank - b.impact_rank)
    : [];

  const currentIndex = sortedChecks.findIndex((item) => item.id === issueId);
  const check = currentIndex >= 0 ? sortedChecks[currentIndex] : null;

  if (!scan || !check) {
    return (
      <section className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <AlertCircle className="mx-auto h-10 w-10 text-amber-500" />
        <h1 className="mt-4 text-xl font-bold text-slate-900">Issue Details Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          We could not locate check{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5">{issueId}</code> for this audit.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {scan && (
            <Link
              to={`/results/${scan.scan_id}`}
              state={{ scan }}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Report
            </Link>
          )}
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            New Audit
          </Link>
        </div>
      </section>
    );
  }

  const badge = STATUS_BADGE[check.status] || STATUS_BADGE.warning;
  const StatusIcon = badge.icon;
  const previousCheck = currentIndex > 0 ? sortedChecks[currentIndex - 1] : null;
  const nextCheck = currentIndex < sortedChecks.length - 1 ? sortedChecks[currentIndex + 1] : null;
  const imageFixes = check.ai_fix?.image_fixes || [];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Breadcrumb back to Results */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/results/${scan.scan_id}`}
          state={{ scan }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {scan.domain} Report
        </Link>

        <span className="text-xs font-medium text-slate-500">
          Priority #{check.impact_rank} of {sortedChecks.length}
        </span>
      </div>

      {/* Main Issue Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${badge.className}`}
          >
            <StatusIcon className="h-3.5 w-3.5" />
            {badge.label}
          </span>

          {check.severity !== 'none' && (
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase ${
                SEVERITY_BADGE[check.severity] || SEVERITY_BADGE.low
              }`}
            >
              {check.severity} impact
            </span>
          )}

          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
            {check.category}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">{check.name}</h1>
        <p className="mt-1 text-xs text-slate-500">{scan.url}</p>

        {/* Evidence + Why It Matters */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
              <FileSearch className="h-4 w-4 text-slate-600" />
              What We Found (Evidence)
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-800">{check.evidence}</p>
          </div>

          <div className="rounded-xl border border-amber-200/80 bg-amber-50/40 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-800">
              <Lightbulb className="h-4 w-4 text-amber-600" />
              Why It Matters
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-800">{check.why_it_matters}</p>
          </div>
        </div>
      </section>

      {/* Gemini AI Recommendation & Ready-to-Paste Code */}
      <section className="rounded-2xl border border-indigo-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-base font-bold text-slate-900">Gemini AI Action Plan</h2>
            <p className="text-xs text-slate-500">
              Plain-English recommendation and ready-to-paste fix for your site.
            </p>
          </div>
        </div>

        <p className="mt-4 rounded-xl bg-indigo-50/60 p-4 text-sm leading-relaxed text-slate-800">
          {check.ai_fix?.summary || 'No action needed for this check.'}
        </p>

        {check.ai_fix?.ready_to_paste_code && (
          <div className="mt-5 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300">
                <Code2 className="h-4 w-4 text-indigo-400" />
                Ready-to-Paste Code
              </span>
              <CopySnippetButton text={check.ai_fix.ready_to_paste_code} />
            </div>
            <pre className="overflow-x-auto p-4 text-xs leading-relaxed text-emerald-300">
              <code>{check.ai_fix.ready_to_paste_code}</code>
            </pre>
          </div>
        )}
      </section>

      {/* Multimodal Image Alt-Text Fixes */}
      {imageFixes.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-indigo-600" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Gemini Vision Alt-Text Fixes ({imageFixes.length})
              </h2>
              <p className="text-xs text-slate-500">
                Generated by inspecting each image directly and writing accessible descriptions.
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {imageFixes.map((imgFix) => (
              <div
                key={imgFix.image_url}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={imgFix.image_url}
                    target="_blank"
                    rel="noreferrer"
                    className="truncate text-xs font-semibold text-indigo-600 hover:underline"
                  >
                    {imgFix.image_url}
                  </a>
                  <span className="rounded bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                    Current alt: {imgFix.current_alt === '' ? 'empty ("")' : 'missing'}
                  </span>
                </div>

                <p className="mt-2.5 text-sm text-slate-800">
                  <span className="font-semibold text-slate-600">Suggested alt: </span>
                  &ldquo;{imgFix.suggested_alt}&rdquo;
                </p>

                <div className="mt-3 flex flex-col gap-2 rounded-lg bg-slate-900 p-3 sm:flex-row sm:items-center sm:justify-between">
                  <code className="overflow-x-auto text-xs text-emerald-300">
                    {imgFix.ready_to_paste_html}
                  </code>
                  <div className="shrink-0">
                    <CopySnippetButton text={imgFix.ready_to_paste_html} label="Copy <img>" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Previous / Next Check Navigation */}
      <nav
        aria-label="Issue navigation"
        className="flex items-center justify-between gap-4 border-t border-slate-200 pt-4"
      >
        {previousCheck ? (
          <Link
            to={`/results/${scan.scan_id}/issue/${previousCheck.id}`}
            state={{ scan, check: previousCheck }}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>
              #{previousCheck.impact_rank} {previousCheck.name}
            </span>
          </Link>
        ) : (
          <span />
        )}

        {nextCheck && (
          <Link
            to={`/results/${scan.scan_id}/issue/${nextCheck.id}`}
            state={{ scan, check: nextCheck }}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700 sm:text-sm"
          >
            <span>
              #{nextCheck.impact_rank} {nextCheck.name}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </nav>
    </div>
  );
}
