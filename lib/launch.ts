/**
 * Launch switches (set in Vercel → Settings → Environment Variables, then
 * redeploy; defaults are the pre-launch state).
 *
 * NEXT_PUBLIC_MAIN_CTA      "waitlist" (default) — the home page's main call
 *                           to action is the waitlist form; "appstore" — the
 *                           App Store download button instead.
 * NEXT_PUBLIC_APP_STORE_URL the App Store page of MyBaeX.
 * NEXT_PUBLIC_API_URL       the API the waitlist and invite pages talk to.
 */
export const MAIN_CTA: 'waitlist' | 'appstore' =
  process.env.NEXT_PUBLIC_MAIN_CTA === 'appstore' ? 'appstore' : 'waitlist';

export const APP_STORE_URL =
  process.env.NEXT_PUBLIC_APP_STORE_URL || 'https://apps.apple.com/app/id6842737314';

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'https://api.mybae.si').replace(/\/$/, '');
