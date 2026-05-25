export default function Toast({ toasts, onRemove }) {
  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className={`flex min-w-[300px] max-w-sm items-center gap-3 rounded-xl border px-4 py-3.5 text-sm shadow-card backdrop-blur-xl animate-slide-in-right transition-all duration-300 ease-smooth ${
            toast.type === 'error'
              ? 'border-red-500/40 bg-red-950/95 text-red-100'
              : 'border-mongodb-green/40 bg-mongodb-elevated/95 text-white ring-1 ring-mongodb-green/20'
          }`}
        >
          {toast.type === 'success' && (
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-mongodb-green/20">
              <svg className="h-4 w-4 text-mongodb-greenlight" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </span>
          )}
          <span className="flex-1 leading-snug">{toast.message}</span>
          <button
            type="button"
            onClick={() => onRemove(toast.id)}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-gray-400 transition-all duration-300 ease-smooth hover:bg-white/10 hover:text-white"
            aria-label="Dismiss"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
