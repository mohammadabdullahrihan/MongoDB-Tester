import { useCallback, useEffect, useState } from 'react';
import { api } from './api/client';
import StatusBadge from './components/StatusBadge';
import MongoDbIcon from './components/MongoDbIcon';
import ConnectionPanel from './components/ConnectionPanel';
import DemoDataPanel from './components/DemoDataPanel';
import TesterPanel from './components/TesterPanel';
import Toast from './components/Toast';
import EmptyStateCard from './components/EmptyStateCard';
import LoadingOverlay from './components/LoadingOverlay';

let toastId = 0;

const STEPS = [
  { num: 1, label: 'Connect', done: (c) => c },
  { num: 2, label: 'Seed data', done: (c, d) => c && d },
  { num: 3, label: 'Run CRUD', done: (c, d) => c && d },
];

export default function App() {
  const [connected, setConnected] = useState(false);
  const [database, setDatabase] = useState(null);
  const [loading, setLoading] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [demoCreated, setDemoCreated] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const refreshStatus = useCallback(async () => {
    try {
      const status = await api.getStatus();
      setConnected(status.connected);
      setDatabase(status.database);
      if (status.connected) {
        const docs = await api.getDocuments();
        setDocuments(docs.documents || []);
        if (docs.documents?.length > 0) setDemoCreated(true);
      }
    } catch {
      setConnected(false);
      setDatabase(null);
    }
  }, []);

  useEffect(() => {
    refreshStatus();
  }, [refreshStatus]);

  const withLoading = async (fn) => {
    setLoading(true);
    try {
      return await fn();
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = (connectionString) =>
    withLoading(async () => {
      const result = await api.testConnection(connectionString);
      setConnected(true);
      setDatabase(result.database);
      addToast(result.message || 'Connected successfully!');
      return result;
    });

  const handleDisconnect = () =>
    withLoading(async () => {
      await api.disconnect();
      setConnected(false);
      setDatabase(null);
      setDocuments([]);
      setDemoCreated(false);
      addToast('Disconnected.');
    });

  const handleCreateDemo = () =>
    withLoading(async () => {
      const result = await api.createDemoData();
      setDemoCreated(true);
      addToast(`${result.message} IDs: ${result.insertedIds?.join(', ')}`);
      const docs = await api.getDocuments();
      setDocuments(docs.documents || []);
      return result;
    });

  const handleRefresh = () =>
    withLoading(async () => {
      const docs = await api.getDocuments();
      setDocuments(docs.documents || []);
      addToast(`Loaded ${docs.count} document(s).`);
    });

  const handleInsert = (body) =>
    withLoading(async () => {
      const result = await api.insert(body);
      addToast(result.message);
      return result;
    });

  const handleUpdate = (body) =>
    withLoading(async () => {
      const result = await api.update(body);
      addToast(result.message);
      return result;
    });

  const handleDelete = (email) =>
    withLoading(async () => {
      const result = await api.delete(email);
      addToast(result.message);
      return result;
    });

  const handleQuery = (filter) =>
    withLoading(async () => {
      const result = await api.query(filter);
      addToast(`Query returned ${result.count} result(s).`);
      return result;
    });

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 bg-grid bg-grid-pattern opacity-60" aria-hidden />
      <div className="pointer-events-none fixed -left-32 top-20 h-96 w-96 rounded-full bg-mongodb-green/10 blur-[100px]" aria-hidden />
      <div className="pointer-events-none fixed -right-24 bottom-32 h-80 w-80 rounded-full bg-mongodb-greenlight/8 blur-[90px]" aria-hidden />
      <div className="pointer-events-none fixed left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 rounded-full bg-mongodb-darkgreen/20 blur-[80px]" aria-hidden />

      <header className="navbar-shell">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-mongodb-green/40 to-transparent" aria-hidden />
        <div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:max-w-6xl">
          <div className="flex items-center gap-4 animate-fade-in">
            <div className="navbar-logo">
              <span className="navbar-logo-glow" aria-hidden />
              <MongoDbIcon className="relative h-8 w-4 drop-shadow-[0_0_12px_rgba(0,237,100,0.45)]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  MongoDB{' '}
                  <span className="bg-gradient-to-r from-mongodb-greenlight via-mongodb-mint to-mongodb-greenlight bg-clip-text text-transparent">
                    Tester
                  </span>
                </h1>
                <span className="hidden rounded-md bg-mongodb-green/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-mongodb-greenlight ring-1 ring-mongodb-green/25 sm:inline">
                  Dev Tool
                </span>
              </div>
              <p className="mt-1 max-w-md text-sm leading-relaxed text-gray-400">
                Connect, seed demo data, and run CRUD — all in one place
              </p>
            </div>
          </div>
          <StatusBadge connected={connected} database={database} />
        </div>
      </header>

      <main className="relative mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 lg:max-w-6xl">
        {connected && (
          <nav
            className="content-expand flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/[0.06] bg-mongodb-elevated/50 px-4 py-3 backdrop-blur-sm"
            aria-label="Progress"
          >
            {STEPS.map((step, i) => {
              const done = step.done(connected, demoCreated);
              return (
                <div key={step.num} className="flex items-center gap-2">
                  {i > 0 && <span className="mx-1 hidden h-px w-6 bg-mongodb-slate/50 sm:block" />}
                  <span
                    className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${done
                      ? 'bg-mongodb-green/15 text-mongodb-greenlight ring-1 ring-mongodb-green/30'
                      : 'text-gray-500'
                      }`}
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] ${done ? 'bg-mongodb-green text-white' : 'bg-mongodb-slate/40 text-gray-400'
                        }`}
                    >
                      {done ? '✓' : step.num}
                    </span>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </nav>
        )}

        <div className="animate-fade-in">
          <ConnectionPanel
            connected={connected}
            onConnect={handleConnect}
            onDisconnect={handleDisconnect}
            loading={loading}
          />
        </div>

        {connected && (
          <div className="space-y-8 animate-fade-in">
            <DemoDataPanel onCreate={handleCreateDemo} loading={loading} demoCreated={demoCreated} />
            <TesterPanel
              documents={documents}
              onRefresh={handleRefresh}
              onInsert={handleInsert}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
              onQuery={handleQuery}
              loading={loading}
            />
          </div>
        )}

        {!connected && (
          <div className="animate-fade-in">
            <EmptyStateCard />
          </div>
        )}
      </main>

      <footer className="relative border-t border-white/[0.04] py-8 text-center">
        <p className="text-xs text-gray-500">
          Connection strings stay in server memory only — never written to disk.
        </p>
      </footer>

      <Toast toasts={toasts} onRemove={removeToast} />

      {loading && (
        <LoadingOverlay
          message={connected ? 'Processing...' : 'Connecting to MongoDB'}
          subMessage={connected ? 'Please wait while we complete the operation' : 'Establishing secure connection'}
        />
      )}
    </div>
  );
}
