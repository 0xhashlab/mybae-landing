'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from '@/components/icons';
import { WaitlistForm } from '@/components/waitlist-form';
import { API_URL, APP_STORE_URL, MAIN_CTA } from '@/lib/launch';

type Preview = { valid: boolean; code: string | null; reward: { active: boolean; days: number; tier: string } };

/** The code from /i/<code>/ (Vercel rewrites it to this page) or ?code=. */
function codeFromUrl(): string | null {
  const fromPath = window.location.pathname.match(/^\/i\/([^/]+)\/?$/)?.[1];
  const raw = fromPath ?? new URLSearchParams(window.location.search).get('code') ?? '';
  const code = decodeURIComponent(raw).trim().toUpperCase();
  return /^[A-Z0-9]{6}$/.test(code) ? code : null;
}

const plan = (tier: string) => (tier === 'PREMIUM' ? 'Premium' : 'Plus');

/**
 * mybae.si/i/<code>: someone shared their invite. Says what the invite gives
 * (from the API, so it is always the current reward), then the App Store
 * button — or, while the app is not out yet, the waitlist with the code saved.
 */
export function InviteLanding() {
  const [code, setCode] = useState<string | null | undefined>(undefined);
  const [preview, setPreview] = useState<Preview | null>(null);

  useEffect(() => {
    const c = codeFromUrl();
    setCode(c);
    if (!c) return;
    fetch(`${API_URL}/api/referrals/codes/${encodeURIComponent(c)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((p: Preview | null) => setPreview(p))
      .catch(() => setPreview(null));
  }, []);

  const valid = preview?.valid ?? Boolean(code);
  const days = preview?.reward.active ? preview.reward.days : 0;

  return (
    <div className="max-w-[560px]">
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-mist sm:text-[12px]">You&apos;re invited</p>
      <h1 className="mt-5 text-[44px] font-bold leading-[1.02] tracking-[-0.04em] sm:text-[60px]">
        <span className="block">You were invited</span>
        <span className="text-gradient block pb-2">to My Bae.</span>
      </h1>
      {code === undefined ? null : !code || (preview && !valid) ? (
        <p className="mt-6 text-[18px] leading-[1.5] text-mist">
          This invite link doesn&apos;t look right. You can still join My Bae below.
        </p>
      ) : days > 0 ? (
        <p className="mt-6 text-[21px] leading-[1.35] text-white sm:text-[24px]">
          Sign up with this invite and you <span className="font-semibold">both</span> get{' '}
          <span className="text-gradient font-semibold">{days} days of {plan(preview!.reward.tier)} free</span>.
        </p>
      ) : (
        <p className="mt-6 text-[19px] leading-[1.45] text-white">
          A friend wants you on My Bae.{' '}
          {preview ? 'The free-days invite rewards have all been given out, but the invite still works.' : ''}
        </p>
      )}

      {code && valid ? (
        <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-panel px-5 py-3">
          <span className="text-[12px] uppercase tracking-[0.2em] text-dim">Invite code</span>
          <span className="select-all text-[22px] font-bold tracking-[0.25em] text-white">{code}</span>
        </div>
      ) : null}

      <div className="mt-8">
        {MAIN_CTA === 'appstore' ? (
          <div className="space-y-4">
            <a
              href={APP_STORE_URL}
              className="bg-cta inline-flex items-center gap-4 rounded-full py-[14px] pl-7 pr-6 text-[15px] font-semibold text-white shadow-[0_18px_40px_-14px_rgba(255,45,120,0.7)]"
            >
              Download on the App Store <ArrowRight className="h-5 w-5" />
            </a>
            {code && valid ? (
              <p className="text-[14px] leading-[1.6] text-mist">
                Already installed?{' '}
                <a href={`thdapp://i/${code}`} className="text-white underline underline-offset-2">
                  Open the invite in the app
                </a>
                , or enter the code <span className="font-semibold text-white">{code}</span> when you sign up.
              </p>
            ) : null}
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-[15px] leading-[1.6] text-mist">
              The iOS app is coming soon. Join the waitlist{code && valid ? ' — your invite code is saved with your spot' : ''}, and
              we&apos;ll email you the moment it&apos;s ready.
            </p>
            <WaitlistForm inviteCode={valid ? code : null} source="invite" />
          </div>
        )}
      </div>
    </div>
  );
}
