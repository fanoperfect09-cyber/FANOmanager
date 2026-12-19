export default function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#0f766e" />
      {/* un entonnoir stylisé */}
      <path d="M6 8h20l-7.5 9v6l-5 2.5V17z" fill="#fff" />
      <circle cx="25" cy="7" r="3" fill="#f59e0b" />
    </svg>
  );
}
