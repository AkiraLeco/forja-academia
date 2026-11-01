export default function Logo({ className = '' }) {
  return (
    <span className={`logo ${className}`} aria-label="FORJA Academia">
      <svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true">
        <rect width="64" height="64" rx="12" fill="#E63946" />
        <path d="M18 14h30v9H28v7h16v9H28v11H18z" fill="#101010" />
      </svg>
      <span className="logo-text">
        FORJA<small>ACADEMIA</small>
      </span>
    </span>
  );
}
