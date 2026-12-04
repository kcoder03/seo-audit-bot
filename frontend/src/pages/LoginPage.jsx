import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Lock,
  LogIn,
  LogOut,
  Mail,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { MOCK_USER } from '../data/mockScans';

const SIGN_IN_BENEFITS = [
  'Save scan history and track score improvements week over week',
  'Download full audit reports with Gemini AI code fixes',
  'Enable weekly re-scans and score-drop alerts (Phase 07)',
];

export default function LoginPage({ user, onLogin, onLogout }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleGoogleSignIn = () => {
    onLogin(MOCK_USER);
    navigate('/history');
  };

  const handleEmailSubmit = (event) => {
    event.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setError('');
    const derivedName = trimmedEmail.split('@')[0] || MOCK_USER.name;
    onLogin({
      ...MOCK_USER,
      name: derivedName.charAt(0).toUpperCase() + derivedName.slice(1),
      email: trimmedEmail,
    });
    navigate('/history');
  };

  if (user) {
    return (
      <section className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <UserCheck className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-xl font-bold text-slate-900">Signed in as {user.name}</h1>
        <p className="mt-1 text-sm text-slate-600">{user.email}</p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/history"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Go to Scan History
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto grid max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
      {/* Left Info Panel */}
      <section className="flex flex-col justify-between bg-slate-900 p-8 text-white lg:col-span-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            Optional for quick audits
          </span>
          <h1 className="mt-4 text-2xl font-extrabold leading-snug">
            Save every SEO audit and track fixes over time.
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Anyone can run a quick audit from the landing page. Sign in when you want to keep your
            history and reports.
          </p>

          <ul className="mt-6 space-y-3 text-xs text-slate-200">
            {SIGN_IN_BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 text-[11px] text-slate-400">
          Phase 03 mock authentication — real GCP identity tokens connect in Phase 07.
        </p>
      </section>

      {/* Right Auth Form */}
      <section className="p-6 sm:p-8 lg:col-span-7">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-xl font-bold text-slate-900">
            {mode === 'signin' ? 'Sign in to your account' : 'Create your free account'}
          </h2>
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'signin' ? 'signup' : 'signin');
              setError('');
            }}
            className="text-xs font-semibold text-indigo-600 hover:underline"
          >
            {mode === 'signin' ? 'Need an account?' : 'Already have one?'}
          </button>
        </div>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-700">
            G
          </span>
          Continue with Google (Mock as {MOCK_USER.name})
        </button>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-xs font-medium text-slate-400">or with email</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <form onSubmit={handleEmailSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold text-slate-700">
              Email address
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="karthik@example.com"
                className="w-full rounded-xl border border-slate-300 py-2.5 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-password" className="block text-xs font-semibold text-slate-700">
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="At least 6 characters"
                className="w-full rounded-xl border border-slate-300 py-2.5 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-rose-600">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <LogIn className="h-4 w-4" />
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </section>
    </div>
  );
}
