import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Globe,
  History as HistoryIcon,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { MOCK_HISTORY } from '../data/mockScans';
import { getMockScanById, startMockScan } from '../services/mockScanService';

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

function getScoreTone(score) {
  if (score >= 80) return 'border-emerald-200 bg-emerald-50 text-emerald-700';
  if (score >= 50) return 'border-amber-200 bg-amber-50 text-amber-700';
  return 'border-rose-200 bg-rose-50 text-rose-700';
}

export default function HistoryPage() {
  const navigate = useNavigate();
  const [historyItems, setHistoryItems] = useState(MOCK_HISTORY);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = historyItems.filter((item) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return item.domain.toLowerCase().includes(query) || item.url.toLowerCase().includes(query);
  });

  const resolveScan = (item) => getMockScanById(item.scan_id) || startMockScan(item.url);

  const handleViewReport = (item) => {
    const scan = resolveScan(item);
    navigate(`/results/${scan.scan_id}`, { state: { scan } });
  };

  const handleRescan = (item) => {
    const scan = resolveScan(item);
    navigate(`/scanning/${scan.scan_id}`, { state: { scan } });
  };

  const handleDeleteItem = (scanId) => {
    setHistoryItems((prev) => prev.filter((item) => item.scan_id !== scanId));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <HistoryIcon className="h-5 w-5 text-indigo-600" />
            <h1 className="text-2xl font-extrabold text-slate-900">Scan History</h1>
          </div>
          <p className="mt-1 text-sm text-slate-600">
            Track your past audits, compare score changes over time, and re-scan sites in one click.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {historyItems.length > 0 ? (
            <button
              type="button"
              onClick={() => setHistoryItems([])}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear All (Test Empty State)
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setHistoryItems(MOCK_HISTORY)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restore Sample History
            </button>
          )}

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            New Audit
          </Link>
        </div>
      </section>

      {/* Empty State */}
      {historyItems.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <HistoryIcon className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-lg font-bold text-slate-900">No saved scans yet</h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
            Run your first SEO audit to track scores over time, view Gemini fix plans, and download
            reports.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Run Your First Audit
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setHistoryItems(MOCK_HISTORY)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              Load Sample Scans
            </button>
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          {/* Search Bar */}
          <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by domain or URL..."
                aria-label="Filter scan history"
                className="w-full rounded-xl border border-slate-300 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </div>
            <span className="text-xs font-medium text-slate-500">
              Showing {filteredItems.length} of {historyItems.length} scans
            </span>
          </div>

          {/* Scan List */}
          <div className="mt-4 space-y-3">
            {filteredItems.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
                No scans match &ldquo;{searchQuery}&rdquo;.
              </div>
            ) : (
              filteredItems.map((item) => {
                const delta =
                  item.previous_score !== null && item.previous_score !== undefined
                    ? item.overall_score - item.previous_score
                    : null;

                return (
                  <div
                    key={item.scan_id}
                    className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4 transition-colors hover:border-slate-300 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-4">
                      {/* Score Pill */}
                      <div
                        className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border ${getScoreTone(
                          item.overall_score
                        )}`}
                      >
                        <span className="text-lg font-extrabold leading-none tabular-nums">
                          {item.overall_score}
                        </span>
                        <span className="mt-0.5 text-[10px] font-semibold uppercase">Score</span>
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="truncate text-base font-bold text-slate-900">
                            {item.domain}
                          </h2>

                          {delta !== null && delta !== 0 && (
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                                delta > 0
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-rose-50 text-rose-700'
                              }`}
                            >
                              {delta > 0 ? (
                                <TrendingUp className="h-3 w-3" />
                              ) : (
                                <TrendingDown className="h-3 w-3" />
                              )}
                              {delta > 0 ? `+${delta}` : delta} pts
                            </span>
                          )}

                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                            <Globe className="h-3 w-3" />
                            {item.fetch_method === 'headless_browser'
                              ? 'Headless Browser'
                              : 'HTTP Fetch'}
                          </span>
                        </div>

                        <p className="mt-0.5 truncate text-xs text-slate-500">{item.url}</p>

                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {formatDate(item.created_at)}
                          </span>
                          <span className="font-medium text-rose-700">
                            {item.critical_count} critical{' '}
                            {item.critical_count === 1 ? 'issue' : 'issues'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                      <button
                        type="button"
                        onClick={() => handleViewReport(item)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                      >
                        View Report
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRescan(item)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Re-scan
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteItem(item.scan_id)}
                        aria-label={`Remove ${item.domain} from history`}
                        className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-400 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      )}
    </div>
  );
}
