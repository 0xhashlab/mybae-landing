import Link from 'next/link';
import { LEGAL_LINKS } from '@/lib/legal';
import { Logo } from './logo';

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-[1440px] px-5 pb-14 pt-14 sm:px-10 lg:px-20 lg:pt-[88px]">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <Logo width={136} className="w-[120px] lg:w-[136px]" />
        <nav aria-label="Legal and safety">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-[13px] text-mist sm:flex sm:flex-wrap sm:items-center sm:gap-x-3">
            {LEGAL_LINKS.map((link, i) => (
              <li key={link.slug} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden className="hidden text-dim/60 sm:inline">
                    ·
                  </span>
                )}
                <Link href={`/${link.slug}/`} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mt-6 text-[12px] text-dim md:mt-8">© 2026 BAE Media LLC. All Rights Reserved.</p>
    </footer>
  );
}
