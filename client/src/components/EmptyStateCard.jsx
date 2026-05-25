const FEATURES = [
  {
    label: 'mongodb://',
    desc: 'Local & self-hosted',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2"
        />
      </svg>
    ),
    gradient: 'bg-gradient-to-br from-emerald-500/15 to-teal-500/5',
  },
  {
    label: 'mongodb+srv://',
    desc: 'Atlas & cloud clusters',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
        />
      </svg>
    ),
    gradient: 'bg-gradient-to-br from-mongodb-green/20 to-emerald-500/5',
  },
  {
    label: 'Local & Atlas',
    desc: 'Any deployment',
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
    gradient: 'bg-gradient-to-br from-lime-500/15 to-green-500/5',
  },
];

export default function EmptyStateCard() {
  return (
    <section className="empty-state-card animate-fade-in">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-mongodb-greenlight/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-mongodb-darkgreen/20 blur-3xl" />

      <div className="relative flex flex-col items-center px-4 py-12 text-center sm:px-8 sm:py-14">
        <div className="relative mb-8">
          <div className="absolute inset-0 scale-150 animate-pulse-soft rounded-full bg-mongodb-greenlight/15 blur-2xl" />
          <div className="empty-state-icon relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-mongodb-darkgreen to-mongodb-green">
            <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 7v10c0 2 1 3 3 3h10c2 0 3-1 3-3V7M4 7h16M4 7l2-4h12l2 4M9 11h6"
              />
            </svg>
          </div>
          <span className="empty-state-step absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold">
            1
          </span>
        </div>

        <span className="empty-state-pill mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest">
          <span className="relative flex h-1.5 w-1.5">
            <span className="empty-state-ping absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" />
            <span className="empty-state-dot relative inline-flex h-1.5 w-1.5 rounded-full" />
          </span>
          Connect to begin
        </span>

        <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-[1.65rem]">
          Ready when{' '}
          <span className="bg-gradient-to-r from-mongodb-greenlight to-mongodb-mint bg-clip-text text-transparent">
            you are
          </span>
        </h2>

        <p className="mt-3 max-w-lg text-sm leading-relaxed text-gray-400 sm:text-[15px]">
          Paste your MongoDB connection string above to unlock{' '}
          <span className="font-semibold text-mongodb-greenlight">demo data seeding</span>
          {' '}and the full{' '}
          <span className="font-semibold text-mongodb-greenlight">CRUD tester</span>
          {' '}panel.
        </p>

        <div className="mt-10 grid w-full max-w-2xl gap-3 sm:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <div
              key={feature.label}
              className={`empty-state-feature group flex flex-col items-center gap-2.5 rounded-2xl border px-4 py-4 ${feature.gradient} animate-reveal`}
              style={{ animationDelay: `${0.1 + i * 0.08}s`, opacity: 0 }}
            >
              <span className="empty-state-feature-icon flex h-10 w-10 items-center justify-center rounded-xl">
                {feature.icon}
              </span>
              <div>
                <p className="font-mono text-xs font-bold text-white">{feature.label}</p>
                <p className="mt-0.5 text-[11px] font-medium text-gray-500">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="empty-state-hint mt-8 flex items-center gap-2 text-xs font-medium">
          <svg className="h-4 w-4 text-mongodb-greenlight/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
          <span>Start with the connection panel above</span>
        </div>
      </div>
    </section>
  );
}
