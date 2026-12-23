'use client';

import { useEffect, useState } from 'react';
import { API_URL } from '@/lib/launch';

type Status = 'idle' | 'sending' | 'done' | 'error';

/** UTM tags, where the visitor came from and their language, sent with the sign-up. */
function context() {
  if (typeof window === 'undefined') return {};
  const q = new URLSearchParams(window.location.search);
  const take = (key: string) => q.get(key)?.slice(0, 200) || undefined;
  return {
    utmSource: take('utm_source'),
    utmMedium: take('utm_medium'),
    utmCampaign: take('utm_campaign'),
    utmTerm: take('utm_term'),
    utmContent: take('utm_content'),
    referrer: document.referrer ? document.referrer.slice(0, 500) : undefined,
    locale: navigator.language ? navigator.language.slice(0, 16) : undefined,
  };
}

/**
 * The waitlist: email (required), name (optional), 18+ (required), consent.
 * Everything is shown as plain React text — nothing typed in is ever rendered
 * as HTML. `website` is a honeypot: hidden from people, so only bots fill it.
 */
export function WaitlistForm({ inviteCode, source }: { inviteCode?: string | null; source: string }) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [adult, setAdult] = useState(false);
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const [extra, setExtra] = useState<Record<string, string | undefined>>({});

  useEffect(() => setExtra(context()), []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!adult) {
      setError('Please confirm you are 18 or older.');
      return;
    }
    setStatus('sending');
    try {
      const body: Record<string, unknown> = {
        email: email.trim(),
        ageConfirmed: true,
        source,
        website,
        ...Object.fromEntries(Object.entries(extra).filter(([, v]) => v)),
      };
      if (name.trim()) body.name = name.trim().slice(0, 80);
      if (inviteCode) body.inviteCode = inviteCode;
      const res = await fetch(`${API_URL}/api/waitlist`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        setStatus('done');
        return;
      }
      setStatus('error');
      if (res.status === 429) setError('Too many tries — please wait a minute and try again.');
      else if (res.status === 400) setError('Please check your email address and try again.');
      else setError('Something went wrong. Please try again.');
    } catch {
      setStatus('error');
      setError('Could not reach the server. Please check your connection and try again.');
    }
  };

  if (status === 'done') {
    return (
      <div role="status" className="max-w-[460px] rounded-3xl border border-white/10 bg-panel p-6 sm:p-7">
        <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-teal">You&apos;re on the list</p>
        <p className="mt-3 text-[22px] font-semibold leading-tight text-white">Thanks — we&apos;ll be in touch.</p>
        <p className="mt-3 text-[15px] leading-[1.6] text-mist">
          We&apos;ll email you as soon as My Bae is ready for you
          {inviteCode ? ', and your invite code is saved with your spot' : ''}.
        </p>
      </div>
    );
  }

  const input =
    'w-full rounded-full border border-white/10 bg-panel px-5 py-[13px] text-[15px] text-white placeholder:text-dim outline-none focus:border-pink';

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-[460px] space-y-3" aria-label="Join the waitlist">
      <label className="sr-only" htmlFor="wl-email">Email</label>
      <input
        id="wl-email"
        type="email"
        required
        maxLength={254}
        autoComplete="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={input}
      />
      <label className="sr-only" htmlFor="wl-name">Name (optional)</label>
      <input
        id="wl-name"
        type="text"
        maxLength={80}
        autoComplete="given-name"
        placeholder="Your name (optional)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={input}
      />
      {/* Honeypot: off-screen and skipped by keyboards and screen readers. */}
      <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="wl-website">Website</label>
        <input
          id="wl-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <label className="flex cursor-pointer items-start gap-3 pt-1 text-[14px] leading-[1.5] text-mist">
        <input
          type="checkbox"
          required
          checked={adult}
          onChange={(e) => setAdult(e.target.checked)}
          className="mt-[3px] h-4 w-4 shrink-0 accent-[#ff2d78]"
        />
        <span>I am 18 or older.</span>
      </label>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="bg-cta w-full rounded-full px-7 py-[14px] text-[15px] font-semibold text-white shadow-[0_18px_40px_-14px_rgba(255,45,120,0.7)] disabled:opacity-60 sm:w-auto"
      >
        {status === 'sending' ? 'Joining…' : 'Join the waitlist'}
      </button>
      {error ? (
        <p role="alert" className="text-[14px] text-pink">
          {error}
        </p>
      ) : null}
      <p className="text-[12px] leading-[1.6] text-dim">
        By joining you agree that we email you about My Bae&apos;s launch. We use your email only for that; see our{' '}
        <a href="/privacy/" className="underline decoration-white/30 underline-offset-2 hover:text-white">
          Privacy Policy
        </a>
        . Unsubscribe any time.
      </p>
    </form>
  );
}
