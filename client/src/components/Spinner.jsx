export default function Spinner({ size = 'md', className = '', variant = 'default' }) {
  const sizes = {
    sm: 16,
    md: 24,
    lg: 40,
    xl: 56,
  };

  const strokeWidths = {
    sm: 3,
    md: 3,
    lg: 4,
    xl: 4,
  };

  const s = sizes[size];
  const sw = strokeWidths[size];
  const r = (s - sw) / 2;

  if (variant === 'dots') {
    return (
      <span className={`inline-flex items-center gap-1 ${className}`} role="status" aria-label="Loading">
        <span className="w-2 h-2 rounded-full bg-mongodb-green animate-pulse" style={{ animationDelay: '0ms', animationDuration: '1s' }} />
        <span className="w-2 h-2 rounded-full bg-mongodb-green animate-pulse" style={{ animationDelay: '0.2s', animationDuration: '1s' }} />
        <span className="w-2 h-2 rounded-full bg-mongodb-green animate-pulse" style={{ animationDelay: '0.4s', animationDuration: '1s' }} />
      </span>
    );
  }

  // Simple SVG spinner
  return (
    <span className={`inline-block ${className}`} role="status" aria-label="Loading">
      <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} className="spinner-svg">
        <circle
          cx={s / 2}
          cy={s / 2}
          r={r}
          fill="none"
          stroke="rgba(19, 170, 82, 0.2)"
          strokeWidth={sw}
        />
        <circle
          cx={s / 2}
          cy={s / 2}
          r={r}
          fill="none"
          stroke="#00ed64"
          strokeWidth={sw}
          strokeLinecap="round"
          strokeDasharray="60, 150"
        />
      </svg>
    </span>
  );
}

export function LoadingDots({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="w-2 h-2 rounded-full bg-mongodb-green animate-pulse" style={{ animationDelay: '0ms', animationDuration: '1s' }} />
      <span className="w-2 h-2 rounded-full bg-mongodb-green animate-pulse" style={{ animationDelay: '0.2s', animationDuration: '1s' }} />
      <span className="w-2 h-2 rounded-full bg-mongodb-green animate-pulse" style={{ animationDelay: '0.4s', animationDuration: '1s' }} />
    </span>
  );
}

export function ProgressBar({ progress = 0, className = '' }) {
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full bg-mongodb-slate/30 ${className}`}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-mongodb-darkgreen via-mongodb-green to-mongodb-greenlight transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
