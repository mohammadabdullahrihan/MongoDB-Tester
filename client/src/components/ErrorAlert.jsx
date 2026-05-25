export default function ErrorAlert({ message, onDismiss }) {
  if (!message) return null;

  return (
    <div
      className="flex animate-fade-in items-start gap-3 rounded-xl border border-red-500/30 bg-gradient-to-r from-red-950/50 to-red-900/20 px-4 py-3.5 text-sm text-red-100"
      role="alert"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-500/20">
        <svg className="h-4 w-4 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </span>
      <p className="flex-1 pt-1 leading-relaxed">{message}</p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-red-300 transition-all duration-300 ease-smooth hover:bg-red-500/20 hover:text-white"
          aria-label="Dismiss error"
        >
          ×
        </button>
      )}
    </div>
  );
}
