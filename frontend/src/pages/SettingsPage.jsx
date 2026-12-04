import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCircle2,
  LogIn,
  LogOut,
  Save,
  Settings as SettingsIcon,
  User,
} from 'lucide-react';

function SettingsForm({ user, onUpdateUser, onLogout }) {
  const navigate = useNavigate();
  const [name, setName] = useState(user.name);
  const [weeklyRescan, setWeeklyRescan] = useState(Boolean(user.weekly_rescan_enabled));
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSave = (event) => {
    event.preventDefault();
    const trimmedName = name.trim() || user.name;
    onUpdateUser({
      ...user,
      name: trimmedName,
      weekly_rescan_enabled: weeklyRescan,
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const handleSignOut = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <SettingsIcon className="h-5 w-5 text-indigo-600" />
          <h1 className="text-2xl font-extrabold text-slate-900">Account Settings</h1>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Manage your profile and automated weekly re-scan preferences.
        </p>
      </section>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Details */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <User className="h-4 w-4 text-slate-500" />
            <h2 className="text-base font-bold text-slate-900">Profile</h2>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="settings-name" className="block text-xs font-semibold text-slate-700">
                Display Name
              </label>
              <input
                id="settings-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label
                htmlFor="settings-email"
                className="block text-xs font-semibold text-slate-700"
              >
                Email Address
              </label>
              <input
                id="settings-email"
                type="email"
                value={user.email}
                disabled
                className="mt-1.5 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500"
              />
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-400">
            Account ID: <code className="rounded bg-slate-100 px-1.5 py-0.5">{user.id}</code>
          </p>
        </section>

        {/* Weekly Re-scan Alerts */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
            <Bell className="h-4 w-4 text-slate-500" />
            <h2 className="text-base font-bold text-slate-900">Monitoring &amp; Alerts</h2>
          </div>

          <div className="mt-4 flex items-start justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Weekly automated re-scans</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Automatically re-check your saved URLs every week and flag sites whose SEO score
                drops. (Scheduled on GCP in Phase 07.)
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={weeklyRescan}
              aria-label="Toggle weekly automated re-scans"
              onClick={() => setWeeklyRescan((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                weeklyRescan ? 'bg-indigo-600' : 'bg-slate-200'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                  weeklyRescan ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </section>

        {savedBanner && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="h-4 w-4" />
            Settings saved locally for this Phase 03 session.
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700 hover:bg-rose-100"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <Save className="h-4 w-4" />
            Save Preferences
          </button>
        </div>
      </form>
    </div>
  );
}

export default function SettingsPage({ user, onUpdateUser, onLogout }) {
  if (!user) {
    return (
      <section className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
        <SettingsIcon className="mx-auto h-10 w-10 text-slate-400" />
        <h1 className="mt-4 text-xl font-bold text-slate-900">Sign in to manage settings</h1>
        <p className="mt-2 text-sm text-slate-600">
          Your profile and weekly re-scan preferences are available once you sign in.
        </p>
        <Link
          to="/login"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <LogIn className="h-4 w-4" />
          Go to Sign In
        </Link>
      </section>
    );
  }

  return (
    <SettingsForm key={user.id} user={user} onUpdateUser={onUpdateUser} onLogout={onLogout} />
  );
}
