import { useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';

export default function SerpPreviewCard({ serpPreview }) {
  const [copied, setCopied] = useState(false);

  if (!serpPreview) return null;

  const { before, after } = serpPreview;

  const handleCopyAfterTags = async () => {
    const snippet = `<title>${after.title}</title>\n<meta name="description" content="${after.description}" />`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in non-secure contexts
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">Google SERP Snippet Preview</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            How your page appears on Google Search today vs. Gemini&apos;s optimized rewrite.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyAfterTags}
          className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied Meta Tags!' : 'Copy Improved Meta Tags'}
        </button>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {/* Before Card */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="rounded-full bg-slate-200 px-2.5 py-0.5 font-semibold text-slate-700">
              Before (Current)
            </span>
            <span className="text-slate-500">
              Title: {before.title.length} chars · Desc: {before.description.length} chars
            </span>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <p className="truncate text-xs text-slate-500">{before.url_display}</p>
            <h3 className="mt-1 text-base font-medium leading-snug text-blue-700">
              {before.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{before.description}</p>
          </div>
        </div>

        {/* After Card */}
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4">
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-2.5 py-0.5 font-semibold text-white">
              <Sparkles className="h-3 w-3" />
              After (Gemini Rewrite)
            </span>
            <span className="font-medium text-indigo-700">
              Title: {after.title.length} chars · Desc: {after.description.length} chars
            </span>
          </div>

          <div className="rounded-lg border border-indigo-200 bg-white p-4">
            <p className="truncate text-xs text-slate-500">{after.url_display}</p>
            <h3 className="mt-1 text-base font-medium leading-snug text-blue-700">
              {after.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">{after.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
