import type { Metadata } from 'next';
import { InviteLanding } from '@/components/invite-landing';
import { Showcase } from '@/components/showcase';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: "You're invited to My Bae",
  description: 'A friend invited you to My Bae — sign up with their invite and you both get free days of membership.',
  robots: { index: false },
  openGraph: {
    title: "You're invited to My Bae",
    description: 'Sign up with this invite and you both get free days of membership.',
    siteName: 'My Bae',
    type: 'website',
  },
};

/** /i/<code>/ is rewritten here by vercel.json; the code is read in the browser. */
export default function InvitePage() {
  return (
    <div className="relative overflow-hidden">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-20">
        <section className="hero grid items-center gap-12 pt-12 pb-16 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-6 lg:pt-[58px]">
          <InviteLanding />
          <Showcase />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
