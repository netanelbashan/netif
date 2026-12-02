export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 22.5 24 8l17 14.5M12 20v20h24V20M20 40V29h8v11"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path d="M29 22h3v3h-3z" fill="#B79A5B" />
      <path d="M34 22h2v2h-2z" fill="#B79A5B" />
    </svg>
  );
}
