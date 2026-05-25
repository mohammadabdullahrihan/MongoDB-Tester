export default function StatusBadge({ connected, database }) {
  return (
    <div className="flex flex-wrap items-center gap-3 animate-fade-in">
      <span
        className={`badge-pill ${connected
            ? 'bg-mongodb-green/15 text-mongodb-greenlight ring-1 ring-mongodb-green/35 shadow-glow-sm'
            : 'bg-mongodb-slate/25 text-gray-400 ring-1 ring-mongodb-slate/50'
          }`}
      >
        <span
          className={`inline-flex h-2.5 w-2.5 rounded-full ${connected ? 'bg-mongodb-greenlight' : 'bg-gray-500'
            }`}
        />
        {connected ? 'Connected' : 'Disconnected'}
      </span>
      {connected && database && (
        <span className="rounded-full bg-mongodb-elevated px-4 py-1.5 text-xs ring-1 ring-white/[0.06]">
          <span className="text-gray-500">DB</span>{' '}
          <span className="font-mono font-medium text-mongodb-greenlight">{database}</span>
          <span className="mx-1.5 text-mongodb-slatelight">/</span>
          <span className="font-mono text-gray-300">demo_users</span>
        </span>
      )}
    </div>
  );
}
