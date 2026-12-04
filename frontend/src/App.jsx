import { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import { MOCK_USER } from './data/mockScans';
import LandingPage from './pages/LandingPage';
import ScanningPage from './pages/ScanningPage';
import ResultsPage from './pages/ResultsPage';
import SingleIssuePage from './pages/SingleIssuePage';
import HistoryPage from './pages/HistoryPage';
import LoginPage from './pages/LoginPage';
import SettingsPage from './pages/SettingsPage';

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
      <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
        404
      </span>
      <h1 className="mt-3 text-2xl font-bold text-slate-900">Page Not Found</h1>
      <p className="mt-2 text-sm text-slate-600">
        That route does not exist. Head back to start a new SEO audit.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        Go to Landing
      </Link>
    </section>
  );
}

export default function App() {
  const [user, setUser] = useState(MOCK_USER);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar user={user} />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/scanning/:scanId" element={<ScanningPage />} />
          <Route path="/results/:scanId" element={<ResultsPage />} />
          <Route path="/results/:scanId/issue/:issueId" element={<SingleIssuePage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route
            path="/login"
            element={
              <LoginPage
                user={user}
                onLogin={(loggedInUser) => setUser(loggedInUser)}
                onLogout={() => setUser(null)}
              />
            }
          />
          <Route
            path="/settings"
            element={
              <SettingsPage
                user={user}
                onUpdateUser={(updatedUser) => setUser(updatedUser)}
                onLogout={() => setUser(null)}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}
