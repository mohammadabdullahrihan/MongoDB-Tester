import { LoadingDots } from './Spinner';

const SAMPLE_USERS = [
  { name: 'Alice Chen', email: 'alice@example.com', age: 28, color: 'from-emerald-500/20 to-teal-600/10' },
  { name: 'Bob Martinez', email: 'bob@example.com', age: 34, color: 'from-green-500/20 to-emerald-600/10' },
  { name: 'Carol Williams', email: 'carol@example.com', age: 22, color: 'from-lime-500/20 to-green-600/10' },
];

function initials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function DemoDataPanel({ onCreate, loading, demoCreated }) {
  return (
    <section className="card">
      <div className="mb-6 flex items-start gap-4">
        <div className="section-icon">
          <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7M4 7h16M4 7l2-4h12l2 4M9 11h6" />
          </svg>
        </div>
        <div>
          <h2 className="section-title">Demo Data Creator</h2>
          <p className="section-subtitle">
            Seeds{' '}
            <code className="rounded-md bg-mongodb-dark px-1.5 py-0.5 font-mono text-xs text-mongodb-greenlight ring-1 ring-mongodb-green/20">
              mongodb_tester.demo_users
            </code>
          </p>
        </div>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {SAMPLE_USERS.map((user) => (
          <div
            key={user.email}
            className={`rounded-xl border border-white/[0.06] bg-gradient-to-br ${user.color} p-4 transition-all duration-300 ease-smooth hover:scale-[1.02] hover:border-mongodb-green/20`}
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="user-avatar">{initials(user.name)}</div>
              <div className="min-w-0">
                <p className="truncate font-semibold text-white">{user.name}</p>
                <p className="truncate font-mono text-[10px] text-mongodb-greenlight/90">{user.email}</p>
              </div>
            </div>
            <span className="inline-block rounded-full bg-mongodb-dark/50 px-2.5 py-0.5 text-xs text-gray-400">
              Age {user.age}
            </span>
          </div>
        ))}
      </div>

      <button
        type="button"
        className={`btn-primary ${loading ? 'btn-loading' : ''}`}
        onClick={onCreate}
        disabled={loading}
      >
        {loading ? (
          <LoadingDots />
        ) : (
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        )}
        {loading ? 'Creating...' : demoCreated ? 'Re-seed Demo Data' : 'Create Demo Data'}
      </button>

      {demoCreated && (
        <p className="mt-4 flex items-center gap-2 text-sm text-mongodb-greenlight">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Demo data is ready — use the tester panel below for CRUD.
        </p>
      )}
    </section>
  );
}
