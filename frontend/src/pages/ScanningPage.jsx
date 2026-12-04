import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Globe,
  Loader2,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { getMockScanById } from '../services/mockScanService';

const SCAN_STAGES = [
  {
    id: 'fetch',
    label: 'Fetching page',
    detail: 'Connecting to site, checking redirects, and choosing HTTP or headless browser',
    icon: Globe,
  },
  {
    id: 'checks',
    label: 'Running 10 SEO checks',
    detail: 'Auditing title, meta description, headings, alt tags, links, schema, and Core Web Vitals',
    icon: Wrench,
  },
  {
    id: 'gemini',
    label: 'Generating Gemini fixes',
    detail: 'Ranking issues by impact and drafting plain-English explanations & copy-paste code',
    icon: Sparkles,
  },
];

export default function ScanningPage() {
  const { scanId } = useParams();
  const location = useLocation();
  const scan = location.state?.scan || getMockScanById(scanId);

  if (!scan) {
    return (
      <section className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <AlertTriangle className="mx-auto h-10 w-10 text-amber-500" />
        <h1 className="mt-4 text-xl font-bold text-slate-900">Scan Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          We could not find scan <code className="rounded bg-slate-100 px-1.5 py-0.5">{scanId}</code>.
          Start a fresh audit from the landing page.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to New Audit
        </Link>
      </section>
    );
  }

  return <ScanningRunner key={`${scan.scan_id}:${scan.url}`} scan={scan} />;
}

function ScanningRunner({ scan }) {
  const navigate = useNavigate();

  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [hasFailed, setHasFailed] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    if (scan.status === 'failed') {
      const failTimer = setTimeout(() => {
        setHasFailed(true);
      }, 1100);
      return () => clearTimeout(failTimer);
    }

    const stage2Timer = setTimeout(() => setActiveStageIndex(1), 900);
    const stage3Timer = setTimeout(() => setActiveStageIndex(2), 1800);
    const doneTimer = setTimeout(() => {
      setActiveStageIndex(3);
      navigate(`/results/${scan.scan_id}`, {
        replace: true,
        state: { scan },
      });
    }, 2700);

    return () => {
      clearTimeout(stage2Timer);
      clearTimeout(stage3Timer);
      clearTimeout(doneTimer);
    };
  }, [scan, navigate, retryKey]);

  const handleRetry = () => {
    setActiveStageIndex(0);
    setHasFailed(false);
    setRetryKey((prev) => prev + 1);
  };

  const progressPercent = hasFailed
    ? 33
    : Math.min(100, Math.round((activeStageIndex / SCAN_STAGES.length) * 100));

  return (
    <section className="mx-auto max-w-2xl py-4 sm:py-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {/* Target URL header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
              {hasFailed ? 'Scan Failed' : 'Audit in Progress'}
            </span>
            <h1 className="mt-2 truncate text-lg font-bold text-slate-900 sm:text-xl">
              {scan.domain}
            </h1>
            <p className="truncate text-xs text-slate-500">{scan.url}</p>
          </div>

          <span className="text-sm font-bold tabular-nums text-indigo-600">
            {progressPercent}%
          </span>
        </div>

        {/* Progress bar */}
        <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              hasFailed ? 'bg-rose-500' : 'bg-indigo-600'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Staged Steps */}
        <div className="mt-6 space-y-3">
          {SCAN_STAGES.map((stage, index) => {
            const StageIcon = stage.icon;
            const isCompleted = !hasFailed && activeStageIndex > index;
            const isCurrent = !hasFailed && activeStageIndex === index;
            const isFailedAtStage = hasFailed && index === 0;

            return (
              <div
                key={stage.id}
                className={`flex items-start gap-3.5 rounded-xl border p-4 transition-colors ${
                  isFailedAtStage
                    ? 'border-rose-200 bg-rose-50/70'
                    : isCurrent
                      ? 'border-indigo-200 bg-indigo-50/60'
                      : isCompleted
                        ? 'border-emerald-200 bg-emerald-50/40'
                        : 'border-slate-200 bg-slate-50/50 opacity-65'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {isFailedAtStage ? (
                    <ShieldAlert className="h-5 w-5 text-rose-600" />
                  ) : isCompleted ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  ) : isCurrent ? (
                    <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
                  ) : (
                    <StageIcon className="h-5 w-5 text-slate-400" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-slate-900">{stage.label}</h2>
                    <span className="text-xs font-medium text-slate-500">
                      {isFailedAtStage
                        ? 'Stopped'
                        : isCompleted
                          ? 'Done'
                          : isCurrent
                            ? 'Running...'
                            : 'Waiting'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{stage.detail}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Graceful Error Card for unreachable / failed scans */}
        {hasFailed && scan.error ? (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-5 text-left"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-rose-900">Unable to complete scan</h3>
                  <span className="rounded bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                    {scan.error.code}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-rose-800">{scan.error.message}</p>
                {scan.error.suggestion && (
                  <p className="mt-1 text-xs text-rose-700">{scan.error.suggestion}</p>
                )}

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Retry Scan
                  </button>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 rounded-lg border border-rose-300 bg-white px-4 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100/60"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Try Another URL
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
            <span>
              Scan ID: <code className="rounded bg-slate-100 px-1.5 py-0.5">{scan.scan_id}</code>
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Cancel
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
