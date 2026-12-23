import { ArrowRight } from '@/components/icons';
import { Showcase } from '@/components/showcase';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { WaitlistForm } from '@/components/waitlist-form';
import { APP_STORE_URL, MAIN_CTA } from '@/lib/launch';

const HIGHLIGHTS = [
  'Discover unique personalities',
  'Create your ideal companion',
  'Chat and voice conversations',
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <SiteHeader />

      <main className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-20">
        {/* Hero */}
        <section className="hero grid items-center gap-12 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-6 lg:pt-[58px]">
          <div className="max-w-[560px]">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-mist sm:text-[12px]">
              AI companions, for everyone
            </p>
            <h1 className="mt-5 text-[54px] font-bold leading-[0.98] tracking-[-0.045em] sm:text-[72px] lg:mt-6 xl:text-[84px]">
              <span className="block">Meet Your</span>
              <span className="text-gradient block pb-2">Soulmate.</span>
            </h1>
            <p className="mt-6 max-w-[460px] text-[21px] leading-[1.3] text-white sm:text-[26px] lg:mt-8">
              An inclusive AI dating and companion experience for everyone.
            </p>
            <p className="mt-6 max-w-[500px] text-[16px] leading-[1.6] text-mist sm:text-[18px] lg:mt-8">
              Discover unique personalities, create your ideal companion, and connect through interactive chat and
              voice conversations.
            </p>

            {/* Main call to action: the waitlist until launch (lib/launch.ts,
                NEXT_PUBLIC_MAIN_CTA=appstore switches to the App Store button). */}
            <div id="waitlist" className="mt-9 lg:mt-10">
              {MAIN_CTA === 'appstore' ? (
                <>
                  <a
                    href={APP_STORE_URL}
                    className="bg-cta inline-flex items-center gap-5 rounded-full py-[13px] pl-7 pr-6 shadow-[0_18px_40px_-14px_rgba(255,45,120,0.7)]"
                  >
                    <span className="block text-[15px] font-semibold text-white">Download the iOS APP</span>
                    <ArrowRight className="h-5 w-5 text-white" />
                  </a>
                  <p className="mt-4 text-[13px] text-mist">Your next connection is just the beginning.</p>
                </>
              ) : (
                <>
                  <p className="mb-4 text-[15px] font-semibold text-white">
                    The iOS app is coming soon — join the waitlist to be first in.
                  </p>
                  <WaitlistForm source="home" />
                </>
              )}
            </div>
          </div>

          <Showcase />
        </section>

        {/* Experience highlights */}
        <section aria-label="Experience highlights" className="mt-12 border-y border-white/[0.08] lg:mt-14">
          <ul className="grid divide-y divide-white/[0.06] md:grid-cols-3 md:divide-y-0">
            {HIGHLIGHTS.map((label, i) => (
              <li key={label} className="flex items-baseline gap-3 py-5 md:py-[30px]">
                <span className="text-[13px] font-medium text-pink">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-[17px] font-semibold text-white lg:text-[18px]">{label}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
