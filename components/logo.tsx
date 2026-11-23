import Link from 'next/link';

export function Logo({ className = '', width = 190 }: { className?: string; width?: number }) {
  return (
    <Link href="/" aria-label="My Bae — home" className={`inline-block shrink-0 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/mybae-logo.png"
        alt="My Bae"
        width={width}
        height={Math.round((width * 166) / 600)}
        style={{ width, height: 'auto' }}
        className="max-w-full"
      />
    </Link>
  );
}
