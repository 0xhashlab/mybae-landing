import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { LEGAL_LINKS, type LegalSlug, legalHtml, legalTitle } from '@/lib/legal';

export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL_LINKS.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

const isLegal = (slug: string): slug is LegalSlug => LEGAL_LINKS.some((l) => l.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isLegal(slug)) return {};
  const title = `${legalTitle(slug)} — My Bae`;
  return {
    title,
    alternates: { canonical: `/${slug}/` },
    openGraph: { title, url: `/${slug}/`, siteName: 'My Bae', type: 'article' },
  };
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  if (!isLegal(slug)) notFound();

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-pink/10 blur-[120px]" />
      <SiteHeader />
      <main className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-20">
        <article
          className="legal mx-auto max-w-[780px] pb-8 pt-14 sm:pt-20"
          dangerouslySetInnerHTML={{ __html: legalHtml(slug) }}
        />
      </main>
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-20">
        <div className="border-t border-white/[0.08]" />
      </div>
      <SiteFooter />
    </div>
  );
}
