import { useState } from 'react';
import Spinner from './Spinner';
import ErrorAlert from './ErrorAlert';
import MongoDbIcon from './MongoDbIcon';

export default function ConnectionPanel({ connected, onConnect, onDisconnect, loading }) {
  const [connectionString, setConnectionString] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [databases, setDatabases] = useState([]);

  const handleTest = async () => {
    setError(null);
    setSuccessMsg(null);
    setDatabases([]);

    if (!connectionString.trim()) {
      setError('Please enter a MongoDB connection string.');
      return;
    }

    try {
      const result = await onConnect(connectionString);
      setSuccessMsg(result.message || 'Connection successful!');
      setDatabases(result.databases || []);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDisconnect = async () => {
    setError(null);
    setSuccessMsg(null);
    setDatabases([]);
    try {
      await onDisconnect();
      setConnectionString('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="connection-card">
      <div className="connection-card-orb" aria-hidden />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-mongodb-darkgreen/15 blur-3xl" aria-hidden />

      <div className="relative mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="section-icon !h-12 !w-12 !rounded-2xl">
            <MongoDbIcon className="h-6 w-3 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-mongodb-green/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-mongodb-greenlight ring-1 ring-mongodb-green/20">
                Step 1
              </span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">Connection Tester</h2>
            <p className="mt-1 text-sm leading-relaxed text-gray-400">
              Verify your MongoDB URI with a live ping
            </p>
          </div>
        </div>
        {connected && (
          <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-mongodb-green/15 px-4 py-1.5 text-xs font-semibold text-mongodb-greenlight ring-1 ring-mongodb-green/30 shadow-glow-sm">
            <span className="inline-flex h-2 w-2 rounded-full bg-mongodb-greenlight" />
            Live connection
          </span>
        )}
      </div>

      <div className="relative space-y-6">
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="connection-string" className="text-sm font-semibold text-gray-200">
              Connection String
            </label>
            <div className="flex flex-wrap gap-2">
              <span className="connection-chip">mongodb://</span>
              <span className="connection-chip">mongodb+srv://</span>
            </div>
          </div>
          <div className="connection-input-wrap">
            <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mongodb-greenlight/70">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                />
              </svg>
            </div>
            <input
              id="connection-string"
              type={showPassword ? 'text' : 'password'}
              className="connection-input"
              placeholder="mongodb+srv://user:pass@cluster.mongodb.net/..."
              value={connectionString}
              onChange={(e) => setConnectionString(e.target.value)}
              disabled={connected || loading}
              autoComplete="off"
              spellCheck={false}
            />
            <button
              type="button"
              className="connection-toggle"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide connection string' : 'Show connection string'}
              title={showPassword ? 'Hide connection string' : 'Show connection string'}
            >
              {showPassword ? (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                  />
                </svg>
              ) : (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              )}
            </button>
          </div>
          <p className="mt-2.5 text-xs text-gray-500">
            Credentials are sent only to your local server — never stored on disk.
          </p>
        </div>

        <ErrorAlert message={error} onDismiss={() => setError(null)} />

        {successMsg && (
          <div className="overflow-hidden rounded-2xl border border-mongodb-green/30 bg-gradient-to-r from-mongodb-darkgreen/50 via-mongodb-green/10 to-transparent">
            <div className="flex items-start gap-4 px-5 py-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mongodb-green/20 ring-1 ring-mongodb-green/30">
                <svg className="h-5 w-5 text-mongodb-greenlight" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-mongodb-mint">{successMsg}</p>
                {databases.length > 0 && (
                  <p className="mt-2 text-xs leading-relaxed text-gray-400">
                    <span className="font-medium text-gray-500">Databases: </span>
                    {databases.slice(0, 8).join(', ')}
                    {databases.length > 8 && ` (+${databases.length - 8} more)`}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-gray-500">
            {connected ? 'Connected — disconnect to try another URI.' : 'Paste your Atlas or local URI, then test.'}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className={`btn-primary min-w-[160px] ${loading ? 'btn-loading' : ''}`}
              onClick={handleTest}
              disabled={connected || loading}
            >
              {loading ? (
                <Spinner size="sm" />
              ) : (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              )}
              {loading ? 'Connecting...' : 'Test Connection'}
            </button>
            {connected && (
              <button
                type="button"
                className={`btn-secondary ${loading ? 'btn-loading' : ''}`}
                onClick={handleDisconnect}
                disabled={loading}
              >
                {loading && <Spinner size="sm" />}
                Disconnect
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
