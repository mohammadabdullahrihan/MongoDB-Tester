export default function MongoDbIcon({ className = 'h-6 w-6', title = 'MongoDB' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 256 549"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <path
        d="M116.255 0.002C51.54 31.844 0 133.92 0 256.002c0 95.42 26.87 175.78 78.51 235.42 12.52 13.72 26.14 26.08 40.74 36.58 14.6 10.5 30.18 19.02 46.47 25.02 16.29 6 33.18 9.5 50.28 10.5V0.002h-99.76z"
        fill="#13AA52"
      />
      <path
        d="M139.745 0.002v563.002c17.1-1 34-4.5 50.28-10.5 16.29-6 31.87-14.52 46.47-25.02 14.6-10.5 28.22-22.86 40.74-36.58C329.13 431.78 356 351.42 356 256.002 356 133.92 304.46 31.844 239.745 0.002h-100z"
        fill="#00ED64"
      />
    </svg>
  );
}
