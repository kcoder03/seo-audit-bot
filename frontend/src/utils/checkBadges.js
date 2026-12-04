import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

export const STATUS_BADGE = {
  fail: {
    label: 'Fail',
    className: 'bg-rose-50 text-rose-700 border-rose-200',
    icon: XCircle,
  },
  warning: {
    label: 'Warning',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
    icon: AlertTriangle,
  },
  pass: {
    label: 'Pass',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: CheckCircle2,
  },
};

export const SEVERITY_BADGE = {
  high: 'bg-rose-100 text-rose-800',
  medium: 'bg-amber-100 text-amber-800',
  low: 'bg-slate-100 text-slate-700',
  none: 'bg-emerald-50 text-emerald-700',
};
