import { useState } from 'react';
import Spinner from './Spinner';
import ErrorAlert from './ErrorAlert';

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
    <section className="card">
      <div className="mb-6 flex items-start gap-4">
        <div className="section-icon">
          <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="section-title">Connection Tester</h2>
          <p className="section-subtitle">Verify your MongoDB URI with a live ping</p>
        </div>
        {connected && (
          <span className="shrink-0 rounded-full bg-mongodb-green/15 px-3 py-1 text-xs font-semibold text-mongodb-greenlight ring-1 ring-mongodb-green/25">
            Live
          </span>
        )}
      </div>

      <div className="space-y-5">
        <div>
          <label htmlFor="connection-string" className="mb-2 block text-sm font-medium text-gray-300">
            Connection String
          </label>
          <div className="relative">
            <div className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-mongodb-slatelight">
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
              className="input-field font-mono pl-11 text-xs"
              placeholder="mongodb+srv://user:pass@cluster.mongodb.net/..."
              value={connectionString}
              onChange={(e) => setConnectionString(e.target.value)}
              disabled={connected || loading}
              autoComplete="off"
            />
          </div>
          <button
            type="button"
            className="mt-2 text-xs font-medium text-mongodb-greenlight transition-colors duration-300 ease-smooth hover:text-mongodb-mint"
            onClick={() => setShowPassword((v) => !v)}
          >
            {showPassword ? 'Hide' : 'Show'} connection string
          </button>
        </div>

        <ErrorAlert message={error} onDismiss={() => setError(null)} />

        {successMsg && (
          <div className="animate-fade-in rounded-xl border border-mongodb-green/30 bg-gradient-to-r from-mongodb-darkgreen/40 to-mongodb-green/10 px-4 py-4">
            <div className="flex items-start gap-3">
              <svg className="mt-0.5 h-5 w-5 shrink-0 text-mongodb-greenlight" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-sm font-medium text-mongodb-mint">{successMsg}</p>
                {databases.length > 0 && (
                  <p className="mt-2 text-xs leading-relaxed text-gray-400">
                    <span className="text-gray-500">Databases: </span>
                    {databases.slice(0, 8).join(', ')}
                    {databases.length > 8 && ` (+${databases.length - 8} more)`}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="button"
            className="btn-primary"
            onClick={handleTest}
            disabled={connected || loading}
          >
            {loading ? <Spinner size="sm" /> : (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            )}
            Test Connection
          </button>
          {connected && (
            <button type="button" className="btn-secondary" onClick={handleDisconnect} disabled={loading}>
              Disconnect
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
