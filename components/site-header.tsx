import { Logo } from './logo';

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 pt-5 sm:px-10 sm:pt-6 lg:px-20">
      <Logo width={190} className="w-[120px] min-[380px]:w-[132px] sm:w-[160px] lg:w-[190px]" />
      <div className="flex min-w-0 items-center gap-2 rounded-full border border-white/10 bg-panel px-3 py-2 text-[12px] min-[380px]:gap-2.5 min-[380px]:px-3.5 text-mist sm:px-4 sm:py-2.5 sm:text-[13px]">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-50" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
        </span>
        <span className="truncate whitespace-nowrap">
          <span className="hidden min-[380px]:inline">Something special is coming</span>
          <span className="min-[380px]:hidden">Coming soon</span>
        </span>
      </div>
    </header>
  );
}
