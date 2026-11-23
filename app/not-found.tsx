import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';

export default function NotFound() {
  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-[780px] px-5 py-32 text-center">
        <h1 className="text-4xl font-bold">Page not found</h1>
        <Link href="/" className="mt-6 inline-block text-pink underline underline-offset-4">
          Back to My Bae
        </Link>
      </main>
    </div>
  );
}
