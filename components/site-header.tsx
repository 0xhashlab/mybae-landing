import { Logo } from './logo';

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 pt-5 sm:px-10 sm:pt-6 lg:px-20">
      <Logo width={190} className="w-[132px] sm:w-[160px] lg:w-[190px]" />
      <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-panel px-3.5 py-2 text-[12px] text-mist sm:px-4 sm:py-2.5 sm:text-[13px]">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-50" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
        </span>
        <span className="whitespace-nowrap">Something special is coming</span>
      </div>
    </header>
  );
}
