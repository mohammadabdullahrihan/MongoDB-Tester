export default function LoadingOverlay({ message = 'Connecting...', subMessage = '' }) {
  return (
    <div className="loading-overlay">
      <div className="loading-container">
        <div className="loading-spinner-wrap">
          <svg className="loading-spinner" viewBox="0 0 50 50">
            <circle
              className="loading-spinner-track"
              cx="25"
              cy="25"
              r="20"
              fill="none"
              strokeWidth="4"
            />
            <circle
              className="loading-spinner-head"
              cx="25"
              cy="25"
              r="20"
              fill="none"
              strokeWidth="4"
            />
          </svg>
        </div>

        <div className="loading-text-container">
          <p className="loading-message">{message}</p>
          {subMessage && <p className="loading-submessage">{subMessage}</p>}
        </div>
      </div>
    </div>
  );
}

export function SkeletonCard({ lines = 3 }) {
  return (
    <div className="skeleton-card">
      <div className="skeleton-header">
        <div className="skeleton-avatar" />
        <div className="skeleton-title-block">
          <div className="skeleton-line short" />
          <div className="skeleton-line shorter" />
        </div>
      </div>
      <div className="skeleton-content">
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className="skeleton-line" />
        ))}
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 4 }) {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
