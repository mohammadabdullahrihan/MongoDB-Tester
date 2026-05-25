import { useState } from 'react';
import Spinner from './Spinner';
import ErrorAlert from './ErrorAlert';

const EMPTY_FORM = { name: '', email: '', age: '' };
const EMPTY_UPDATE = { email: '', name: '', age: '' };

function initials(name) {
  if (!name) return '?';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

const TAB_ICONS = {
  list: 'M4 6h16M4 10h16M4 14h16M4 18h16',
  insert: 'M12 4v16m8-8H4',
  update: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
  delete: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
  query: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
};

export default function TesterPanel({
  documents,
  onRefresh,
  onInsert,
  onUpdate,
  onDelete,
  onQuery,
  loading,
}) {
  const [insertForm, setInsertForm] = useState(EMPTY_FORM);
  const [updateForm, setUpdateForm] = useState(EMPTY_UPDATE);
  const [deleteEmail, setDeleteEmail] = useState('');
  const [queryFilter, setQueryFilter] = useState('{\n  "age": { "$gt": 25 }\n}');
  const [queryResults, setQueryResults] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('list');

  const tabs = [
    { id: 'list', label: 'List All' },
    { id: 'insert', label: 'Insert' },
    { id: 'update', label: 'Update' },
    { id: 'delete', label: 'Delete' },
    { id: 'query', label: 'Query' },
  ];

  const run = async (fn) => {
    setError(null);
    try {
      await fn();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleInsert = () =>
    run(async () => {
      await onInsert({
        name: insertForm.name,
        email: insertForm.email,
        age: insertForm.age,
      });
      setInsertForm(EMPTY_FORM);
      await onRefresh();
    });

  const handleUpdate = () =>
    run(async () => {
      const payload = { email: updateForm.email };
      if (updateForm.name) payload.name = updateForm.name;
      if (updateForm.age !== '') payload.age = updateForm.age;
      await onUpdate(payload);
      setUpdateForm(EMPTY_UPDATE);
      await onRefresh();
    });

  const handleDelete = () =>
    run(async () => {
      await onDelete(deleteEmail);
      setDeleteEmail('');
      await onRefresh();
    });

  const handleQuery = () =>
    run(async () => {
      const result = await onQuery(queryFilter);
      setQueryResults(result);
    });

  return (
    <section className="card">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="section-icon">
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div>
            <h2 className="section-title">CRUD Tester</h2>
            <p className="section-subtitle">Manage documents in demo_users</p>
          </div>
        </div>
        <button type="button" className="btn-secondary shrink-0" onClick={() => run(onRefresh)} disabled={loading}>
          {loading ? <Spinner size="sm" /> : (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          )}
          Refresh
        </button>
      </div>

      <ErrorAlert message={error} onDismiss={() => setError(null)} />

      <div className="mb-6 flex flex-wrap gap-2 rounded-xl bg-mongodb-dark/60 p-1.5 ring-1 ring-white/[0.04]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`tab-btn flex items-center gap-2 ${
              activeTab === tab.id ? 'tab-btn-active' : 'tab-btn-inactive'
            }`}
          >
            <svg className="h-4 w-4 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={TAB_ICONS[tab.id]} />
            </svg>
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'list' && (
        <div className="animate-fade-in">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-gray-400">
              <span className="font-semibold text-mongodb-greenlight">{documents.length}</span>{' '}
              document{documents.length !== 1 ? 's' : ''} in collection
            </p>
          </div>
          {documents.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-mongodb-slate/40 bg-mongodb-dark/40 py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-mongodb-slate/20">
                <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
              <p className="text-sm text-gray-500">No documents yet. Create demo data or insert a user.</p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-white/[0.06] ring-1 ring-white/[0.04]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.06] bg-mongodb-dark/80">
                      <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">User</th>
                      <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">Email</th>
                      <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">Age</th>
                      <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-gray-500">Created</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04]">
                    {documents.map((doc, i) => (
                      <tr
                        key={doc._id}
                        className={`transition-all duration-300 ease-smooth hover:bg-mongodb-green/[0.04] ${
                          i % 2 === 0 ? 'bg-transparent' : 'bg-mongodb-dark/30'
                        }`}
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="user-avatar">{initials(doc.name)}</div>
                            <span className="font-medium text-white">{doc.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <span className="font-mono text-xs text-mongodb-greenlight">{doc.email}</span>
                        </td>
                        <td className="px-5 py-4">
                          <span className="inline-flex min-w-[2rem] justify-center rounded-lg bg-mongodb-slate/30 px-2 py-0.5 text-sm font-medium">
                            {doc.age}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-xs text-gray-500">
                          {doc.createdAt ? new Date(doc.createdAt).toLocaleString() : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'insert' && (
        <div className="grid max-w-md gap-5 animate-fade-in">
          {[
            { key: 'name', label: 'Name', type: 'text', placeholder: 'Jane Doe' },
            { key: 'email', label: 'Email', type: 'email', placeholder: 'jane@example.com' },
            { key: 'age', label: 'Age', type: 'number', placeholder: '30' },
          ].map((field) => (
            <div key={field.key}>
              <label className="mb-2 block text-sm font-medium text-gray-300">{field.label}</label>
              <input
                className="input-field"
                type={field.type}
                value={insertForm[field.key]}
                onChange={(e) => setInsertForm({ ...insertForm, [field.key]: e.target.value })}
                placeholder={field.placeholder}
              />
            </div>
          ))}
          <button type="button" className="btn-primary w-fit" onClick={handleInsert} disabled={loading}>
            {loading ? <Spinner size="sm" /> : null}
            Insert User
          </button>
        </div>
      )}

      {activeTab === 'update' && (
        <div className="grid max-w-md gap-5 animate-fade-in">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">Email (to find user)</label>
            <input
              className="input-field"
              value={updateForm.email}
              onChange={(e) => setUpdateForm({ ...updateForm, email: e.target.value })}
              placeholder="alice@example.com"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">New Name (optional)</label>
            <input
              className="input-field"
              value={updateForm.name}
              onChange={(e) => setUpdateForm({ ...updateForm, name: e.target.value })}
              placeholder="Alice Updated"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">New Age (optional)</label>
            <input
              className="input-field"
              type="number"
              value={updateForm.age}
              onChange={(e) => setUpdateForm({ ...updateForm, age: e.target.value })}
              placeholder="29"
            />
          </div>
          <button type="button" className="btn-primary w-fit" onClick={handleUpdate} disabled={loading}>
            {loading ? <Spinner size="sm" /> : null}
            Update User
          </button>
        </div>
      )}

      {activeTab === 'delete' && (
        <div className="grid max-w-md gap-5 animate-fade-in">
          <div className="rounded-xl border border-red-500/20 bg-red-950/20 px-4 py-3 text-sm text-red-200/90">
            This permanently removes the document matching the email below.
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">Email</label>
            <input
              className="input-field"
              value={deleteEmail}
              onChange={(e) => setDeleteEmail(e.target.value)}
              placeholder="bob@example.com"
            />
          </div>
          <button type="button" className="btn-danger w-fit" onClick={handleDelete} disabled={loading}>
            {loading ? <Spinner size="sm" /> : null}
            Delete User
          </button>
        </div>
      )}

      {activeTab === 'query' && (
        <div className="space-y-5 animate-fade-in">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">MongoDB Filter (JSON)</label>
            <textarea
              className="input-field min-h-[140px] font-mono text-xs leading-relaxed"
              value={queryFilter}
              onChange={(e) => setQueryFilter(e.target.value)}
              spellCheck={false}
            />
            <p className="mt-2 text-xs text-gray-500">
              Example: <code className="text-mongodb-greenlight/80">{'{ "age": { "$gt": 25 } }'}</code>
            </p>
          </div>
          <button type="button" className="btn-primary w-fit" onClick={handleQuery} disabled={loading}>
            {loading ? <Spinner size="sm" /> : null}
            Run Query
          </button>
          {queryResults && (
            <div className="animate-fade-in overflow-hidden rounded-xl border border-mongodb-green/20 bg-mongodb-dark ring-1 ring-white/[0.04]">
              <div className="flex items-center justify-between border-b border-white/[0.06] bg-mongodb-darkgreen/20 px-4 py-2.5">
                <p className="text-sm font-medium text-mongodb-greenlight">
                  {queryResults.count} result{queryResults.count !== 1 ? 's' : ''}
                </p>
                <span className="font-mono text-[10px] text-gray-500">JSON</span>
              </div>
              <pre className="max-h-72 overflow-auto p-4 font-mono text-xs leading-relaxed text-gray-300">
                {JSON.stringify(queryResults.documents, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
