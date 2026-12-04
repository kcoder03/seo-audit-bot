export default function ScoreRing({ score, gradeLabel }) {
  const safeScore = Math.max(0, Math.min(100, Number(score) || 0));
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (safeScore / 100) * circumference;

  const tone =
    safeScore >= 80
      ? { stroke: 'text-emerald-500', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' }
      : safeScore >= 50
        ? { stroke: 'text-amber-500', badge: 'bg-amber-50 text-amber-700 border-amber-200' }
        : { stroke: 'text-rose-500', badge: 'bg-rose-50 text-rose-700 border-rose-200' };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex h-36 w-36 items-center justify-center">
        <svg className="h-36 w-36 -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            className="text-slate-100"
          />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`${tone.stroke} transition-all duration-700`}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-extrabold tabular-nums text-slate-900">{safeScore}</span>
          <span className="text-xs font-medium text-slate-400">out of 100</span>
        </div>
      </div>

      {gradeLabel && (
        <span
          className={`mt-2 inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold ${tone.badge}`}
        >
          {gradeLabel}
        </span>
      )}
    </div>
  );
}
