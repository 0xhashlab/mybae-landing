type P = { className?: string };

export const ArrowRight = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Heart = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path
      d="M12 20s-7-4.35-9.33-8.67C1.2 8.6 2.6 5 6.1 5c2.1 0 3.3 1.2 3.9 2.2.6-1 1.8-2.2 3.9-2.2 3.5 0 4.9 3.6 3.43 6.33C19 15.65 12 20 12 20z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      transform="translate(0.9 0)"
    />
  </svg>
);

export const HeartFilled = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path
      fill="currentColor"
      d="M12 21s-7.5-4.6-10-9.2C.4 8.9 1.9 4.5 6 4.5c2.3 0 3.5 1.3 4.1 2.3h.1c.6-1 1.8-2.3 4.1-2.3 4.1 0 5.6 4.4 4 7.3C19.5 16.4 12 21 12 21z"
      transform="translate(1.2 0)"
    />
  </svg>
);

export const HomeIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path fill="currentColor" d="M12 3.2 3.5 10v10.3c0 .4.3.7.7.7H9.5v-6h5v6h5.3c.4 0 .7-.3.7-.7V10L12 3.2z" />
  </svg>
);

export const UserIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <circle cx="10" cy="8" r="3.6" stroke="currentColor" strokeWidth="1.8" />
    <path d="M3.5 20c.6-3.6 3.3-5.6 6.5-5.6s5.9 2 6.5 5.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M18 8v6M15 11h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const ProfileIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <circle cx="9.5" cy="8" r="3.6" stroke="currentColor" strokeWidth="1.8" />
    <path d="M3 20c.6-3.6 3.3-5.6 6.5-5.6 1.3 0 2.5.3 3.5 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="17.5" cy="17" r="2.6" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export const Sliders = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="M4 7h10M18 7h2M4 17h4M12 17h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="16" cy="7" r="2" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="10" cy="17" r="2" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export const ExternalIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
    <path d="M14 4h6v6M20 4l-9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const StatusIcons = ({ className }: P) => (
  <svg viewBox="0 0 66 12" className={className} aria-hidden>
    <g fill="currentColor">
      <rect x="0" y="8" width="3" height="4" rx="0.7" />
      <rect x="4.5" y="6" width="3" height="6" rx="0.7" />
      <rect x="9" y="3.5" width="3" height="8.5" rx="0.7" />
      <rect x="13.5" y="1" width="3" height="11" rx="0.7" />
      <path d="M30 3.2c2.4 0 4.6.9 6.2 2.5l1.2-1.2A10.4 10.4 0 0 0 30 1.5c-2.9 0-5.5 1.1-7.4 3l1.2 1.2A8.7 8.7 0 0 1 30 3.2zm0 3.4c1.5 0 2.8.6 3.8 1.5l1.2-1.2A7 7 0 0 0 30 4.9a7 7 0 0 0-5 2l1.2 1.2c1-.9 2.3-1.5 3.8-1.5zm0 3.4c.6 0 1.1.2 1.5.6L30 12l-1.5-1.4c.4-.4.9-.6 1.5-.6z" />
      <rect x="42" y="1.5" width="20" height="9.5" rx="2.6" fill="none" stroke="currentColor" strokeOpacity="0.45" />
      <rect x="43.6" y="3.1" width="16.8" height="6.3" rx="1.5" />
      <path d="M63.5 4.6v3.4c.7-.2 1.2-.9 1.2-1.7s-.5-1.5-1.2-1.7z" fillOpacity="0.45" />
    </g>
  </svg>
);
